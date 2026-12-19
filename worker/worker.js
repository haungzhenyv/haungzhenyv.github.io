/**
 * HZY · 晴空小站 — 自建全网搜索引擎 Cloudflare Worker 后端
 *
 * 支持多源自动切换（配置任意一个或多个 Secret 即可使用）：
 *   1. SERPER_API_KEY  — Serper.dev（Google 实时网页结果，注册送 2,500 次，免绑卡）
 *   2. TAVILY_API_KEY  — Tavily API（网页结果 + 即时摘要，每月 1,000 次免费，免绑卡）
 *   3. BRAVE_API_KEY   — Brave Search API（独立网页索引，每月 2,000 次免费）
 *
 * 可选环境变量：
 *   - SEARCH_TOKEN     — 自定义访问口令，防止他人盗刷额度
 *   - ALLOWED_ORIGINS  — 逗号分隔的允许来源域名，默认允许 https://haungzhenyv.github.io 及本地 localhost
 *
 * 安全提示：所有 API Key 仅存放在 Cloudflare Worker Secrets 中，切勿写入前端仓库。
 */

const DEFAULT_ORIGIN = "https://haungzhenyv.github.io";
const PROVIDER_ORDER = ["serper", "tavily", "brave"];

function parseAllowedOrigins(env) {
  if (env && typeof env.ALLOWED_ORIGINS === "string" && env.ALLOWED_ORIGINS.trim()) {
    return env.ALLOWED_ORIGINS.split(",")
      .map((s) => s.trim().replace(/\/+$/, ""))
      .filter(Boolean);
  }
  return [DEFAULT_ORIGIN, "http://localhost", "http://127.0.0.1"];
}

function isOriginAllowed(origin, allowedList) {
  if (!origin) return true;
  const clean = origin.trim().replace(/\/+$/, "");
  for (const allowed of allowedList) {
    if (clean === allowed) return true;
    if (allowed === "http://localhost" && /^http:\/\/localhost(:\d+)?$/i.test(clean)) return true;
    if (allowed === "http://127.0.0.1" && /^http:\/\/127\.0\.0\.1(:\d+)?$/i.test(clean)) return true;
  }
  return false;
}

function buildCorsHeaders(origin, allowedList) {
  const allowOrigin = origin && isOriginAllowed(origin, allowedList) ? origin : DEFAULT_ORIGIN;
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Search-Token",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

function jsonResponse(payload, status, corsHeaders, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders,
      ...extraHeaders
    }
  });
}

function getConfiguredProviders(env) {
  const active = [];
  if (env && env.SERPER_API_KEY) active.push("serper");
  if (env && env.TAVILY_API_KEY) active.push("tavily");
  if (env && env.BRAVE_API_KEY) active.push("brave");
  return active;
}

function extractDomain(rawUrl) {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./i, "");
  } catch (e) {
    return "";
  }
}

function clampLimit(raw) {
  const n = Number.parseInt(raw || "8", 10);
  if (!Number.isFinite(n)) return 8;
  return Math.max(1, Math.min(10, n));
}

async function searchWithSerper(q, limit, env) {
  const isChinese = /[\u4e00-\u9fff]/.test(q);
  const res = await fetch("https://google.serper.dev/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-KEY": env.SERPER_API_KEY
    },
    body: JSON.stringify({
      q,
      num: limit,
      hl: isChinese ? "zh-cn" : "en"
    })
  });
  if (!res.ok) {
    throw new Error(`Serper HTTP ${res.status}`);
  }
  const data = await res.json();
  const answer =
    (data.answerBox && (data.answerBox.answer || data.answerBox.snippet)) ||
    (data.knowledgeGraph && data.knowledgeGraph.description) ||
    "";
  const organic = Array.isArray(data.organic) ? data.organic : [];
  const results = organic.slice(0, limit).map((item) => ({
    title: item.title || item.link || "Untitled",
    url: item.link || "",
    snippet: item.snippet || "",
    domain: extractDomain(item.link || ""),
    date: item.date || ""
  })).filter((r) => r.url);

  return { answer: String(answer || "").trim(), results };
}

async function searchWithTavily(q, limit, env) {
  const res = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      api_key: env.TAVILY_API_KEY,
      query: q,
      max_results: limit,
      search_depth: "basic",
      include_answer: true
    })
  });
  if (!res.ok) {
    throw new Error(`Tavily HTTP ${res.status}`);
  }
  const data = await res.json();
  const answer = typeof data.answer === "string" ? data.answer.trim() : "";
  const list = Array.isArray(data.results) ? data.results : [];
  const results = list.slice(0, limit).map((item) => ({
    title: item.title || item.url || "Untitled",
    url: item.url || "",
    snippet: item.content || "",
    domain: extractDomain(item.url || ""),
    date: item.published_date || ""
  })).filter((r) => r.url);

  return { answer, results };
}

async function searchWithBrave(q, limit, env) {
  const endpoint = `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(q)}&count=${limit}`;
  const res = await fetch(endpoint, {
    method: "GET",
    headers: {
      "Accept": "application/json",
      "X-Subscription-Token": env.BRAVE_API_KEY
    }
  });
  if (!res.ok) {
    throw new Error(`Brave HTTP ${res.status}`);
  }
  const data = await res.json();
  const list = (data.web && Array.isArray(data.web.results)) ? data.web.results : [];
  const results = list.slice(0, limit).map((item) => ({
    title: item.title || item.url || "Untitled",
    url: item.url || "",
    snippet: item.description || "",
    domain: extractDomain(item.url || ""),
    date: item.age || ""
  })).filter((r) => r.url);

  return { answer: "", results };
}

const ADAPTERS = {
  serper: searchWithSerper,
  tavily: searchWithTavily,
  brave: searchWithBrave
};

export default {
  async fetch(request, env = {}) {
    const allowedList = parseAllowedOrigins(env);
    const origin = request.headers.get("Origin") || "";
    const corsHeaders = buildCorsHeaders(origin, allowedList);

    if (origin && !isOriginAllowed(origin, allowedList)) {
      return jsonResponse({ ok: false, error: "Origin not allowed" }, 403, corsHeaders);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "GET") {
      return jsonResponse({ ok: false, error: "Method not allowed" }, 405, corsHeaders);
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const configuredProviders = getConfiguredProviders(env);
    const tokenRequired = Boolean(env && typeof env.SEARCH_TOKEN === "string" && env.SEARCH_TOKEN.trim());

    if (path === "/" || path === "/health") {
      return jsonResponse(
        {
          ok: true,
          service: "hzy-omni-search",
          providers: configuredProviders,
          tokenRequired
        },
        200,
        corsHeaders
      );
    }

    if (path !== "/search") {
      return jsonResponse({ ok: false, error: "Not found" }, 404, corsHeaders);
    }

    if (tokenRequired) {
      const provided = (
        request.headers.get("X-Search-Token") ||
        url.searchParams.get("token") ||
        ""
      ).trim();
      if (provided !== env.SEARCH_TOKEN.trim()) {
        return jsonResponse({ ok: false, error: "Invalid or missing search token" }, 401, corsHeaders);
      }
    }

    const q = (url.searchParams.get("q") || "").trim().slice(0, 300);
    if (!q) {
      return jsonResponse({ ok: false, error: "Missing query parameter: q" }, 400, corsHeaders);
    }

    if (!configuredProviders.length) {
      return jsonResponse(
        {
          ok: false,
          error: "No search API key configured in Worker Secrets (SERPER_API_KEY / TAVILY_API_KEY / BRAVE_API_KEY)."
        },
        503,
        corsHeaders
      );
    }

    const requested = (url.searchParams.get("provider") || "auto").trim().toLowerCase();
    const limit = clampLimit(url.searchParams.get("limit"));

    let candidates;
    if (requested === "auto") {
      candidates = PROVIDER_ORDER.filter((p) => configuredProviders.includes(p));
    } else if (ADAPTERS[requested]) {
      if (!configuredProviders.includes(requested)) {
        return jsonResponse(
          { ok: false, error: `Requested provider "${requested}" is not configured in Worker Secrets.` },
          400,
          corsHeaders
        );
      }
      candidates = [requested];
    } else {
      return jsonResponse(
        { ok: false, error: `Unknown provider "${requested}". Use auto, serper, tavily, or brave.` },
        400,
        corsHeaders
      );
    }

    const errors = [];
    for (const name of candidates) {
      try {
        const { answer, results } = await ADAPTERS[name](q, limit, env);
        return jsonResponse(
          {
            ok: true,
            provider: name,
            query: q,
            answer,
            results
          },
          200,
          corsHeaders,
          { "Cache-Control": "public, max-age=120" }
        );
      } catch (err) {
        errors.push(`${name}: ${err && err.message ? err.message : String(err)}`);
      }
    }

    return jsonResponse(
      {
        ok: false,
        error: "All configured search providers failed",
        details: errors
      },
      502,
      corsHeaders
    );
  }
};
