/**
 * ============================================================
 *  HZY 的专属主页配置文件（改这里就能更新全站内容）
 * ============================================================
 *  - 修改个人简介/兴趣/联系方式：编辑 profile
 *  - 修改近况动态：编辑 now
 *  - 发布新文章：在 posts 数组最前面复制新增一个对象即可
 *  - 替换头像：把照片放到 assets/ 目录，并改 profile.avatar
 * ============================================================
 */

window.SITE_DATA = {
  profile: {
    displayName: "HZY",
    handle: "@haungzhenyv",
    siteTitle: "HZY · 纸上客厅",
    issueLabel: "VOL. 01 · DIGITAL GARDEN & INDIE JOURNAL",
    tagline: "写点慢文字，折腾点好用的小工具，在纸感屏幕里搭一间长期主义的线上客厅。",
    bio: "一个喜欢阅读、偏爱干净排版与效率工具的折腾者。平时关注人工智能辅助创作、个人知识库整理、轻量级网页小工具，以及一切让日常变得更从容的好东西。",
    location: "数字书房 · 在线",
    status: "正在搭建个人数字花园",
    avatar: "./assets/avatar-ai.jpg",
    interests: [
      "AI 工作流折腾",
      "独立网页与排版",
      "深度阅读与笔记",
      "效率工具收藏",
      "胶片与慢生活"
    ],
    links: {
      github: "https://github.com/haungzhenyv",
      // 如需对外公开邮箱，把下面双引号里填上你的邮箱即可，例如 "you@example.com"
      email: ""
    }
  },

  now: {
    updatedAt: "2026-12-13",
    items: [
      {
        label: "正在建造",
        title: "整理个人主页与数字花园",
        detail: "把零散的阅读摘录、常用自动化小工具和生活随笔收拢到这个无广告、纯静态的纸上空间。"
      },
      {
        label: "正在阅读",
        title: "《设计中的设计》& 独立博客合集",
        detail: "重新翻看原研哉关于“留白与质感”的章节，顺便逛了一圈中文独立博客圈。"
      },
      {
        label: "正在折腾",
        title: "零依赖纯前端小工具",
        detail: "尝试只用原生 HTML / CSS / JavaScript 实现杂志级阅读体验，拒绝臃肿框架。"
      },
      {
        label: "循环单曲",
        title: "雨夜书房纯音乐 / Lo-fi Jazz",
        detail: "写东西时最喜欢的背景声，节奏稳、不抢戏。"
      }
    ]
  },

  posts: [
    {
      id: "why-a-personal-site",
      title: "为什么我还是想拥有一间自己的网上客厅",
      date: "2026-12-13",
      category: "随笔",
      readTime: "3 分钟",
      featured: true,
      cover: "./assets/art-digital-garden.jpg",
      excerpt: "在算法信息流之外，保留一块不追热点、只按时间慢慢生长的自留地。它不需要很大，干净、诚实、随时能打开就好。",
      content: `
        <p>社交媒体很好用，但一切都流走得太快。昨天刚认真写下的一段想法，明天就被新的推送压到了看不见的地方；格式、字体、推荐权重，全都不由自己做主。</p>
        <p>所以一直想有一块真正属于自己的地方——不需要注册复杂的后台，没有弹窗和信息流推荐，打开就像推开一扇安静的书房门。</p>
        <blockquote>一个好的个人主页，应该像一本可以随时翻页的个人杂志：记录此刻你在读什么、在想什么、又刚做出什么好玩的小东西。</blockquote>
        <p>这个站点完全以纯静态文件运行在 GitHub Pages 上，所有文字和配置都躺在一个简单的本地文件里。哪怕十年后再打开，它依然干净如初。</p>
      `
    },
    {
      id: "warm-paper-aesthetics",
      title: "关于“暖纸感”网页排版的一点偏爱",
      date: "2026-12-10",
      category: "折腾",
      readTime: "4 分钟",
      featured: false,
      cover: "./assets/art-night-sanctuary.jpg",
      excerpt: "纯白底色 `#FFFFFF` 看久了总有点刺眼，而微黄的米白纸色、衬线标题和克制的朱红印章，能让屏幕也多出几分纸张的呼吸感。",
      content: `
        <p>大多数技术主页喜欢用极客黑或者冷白配色，看起来很酷，但长文读超过五分钟，眼睛就容易累。</p>
        <p>做这版页面时，我刻意把背景调成了像档案纸一样的暖米色（<code>#F7F3EB</code>），文字也避开了生硬的纯黑，换成温润的深咖啡墨色（<code>#241E1A</code>）。</p>
        <ul>
          <li><strong>视觉层级</strong>：用衬线体承担标题的仪式感，用无衬线体保证正文的流畅易读；</li>
          <li><strong>克制留白</strong>：不堆满特效和悬浮挂件，让每一张卡片周围都有呼吸的空间；</li>
          <li><strong>深夜台灯模式</strong>：点一下右上角的切换按钮，整页会变成像在暖光台灯下读夜书的暗色护眼模式。</li>
        </ul>
      `
    },
    {
      id: "ai-tools-notes",
      title: "把 AI 当成顺手的副驾驶，而不是喧宾夺主的噪音",
      date: "2026-12-06",
      category: "效率",
      readTime: "3 分钟",
      featured: false,
      cover: "./assets/art-ai-prism.jpg",
      excerpt: "工具真正的价值，不是替你做决定，而是把查资料、格式整理和重复体力活缩到最短，把注意力还给真正重要的判断。",
      content: `
        <p>这一年试过很多 AI 工具之后，我越发觉得最顺手的用法不是让它“一键包办一切”，而是把它拆进日常的小流程里：</p>
        <p>比如快速整理长文档结构、帮着写一个十行就能跑起来的本地小脚本、或者在灵感卡壳时当一个随时接话的讨论伙伴。</p>
        <p>工具永远是副驾驶，方向盘和品味还得握在自己手里。</p>
      `
    },
    {
      id: "how-to-publish-new-post",
      title: "站主备忘：30 秒在这里发一篇新随笔",
      date: "2026-12-01",
      category: "指南",
      readTime: "2 分钟",
      featured: false,
      cover: "./assets/avatar-ai.jpg",
      excerpt: "不需要数据库，也不用学复杂的静态博客生成器。直接编辑本地的 site-content.js 并推上 GitHub，1 分钟自动刷新全网。",
      content: `
        <p>写给以后随时想更新文章的自己，只需三步：</p>
        <ol>
          <li>用记事本或 VS Code 打开本地文件夹 <code>d:\\haungzhenyv.github.io\\data\\site-content.js</code>；</li>
          <li>在 <code>posts</code> 数组的最上面复制一段文章结构，改好标题、日期、摘要和正文 HTML 段落；</li>
          <li>在文件夹里执行 <code>git add .</code> → <code>git commit -m "new post"</code> → <code>git push</code>，等待约 30 秒刷新网页即可看到。</li>
        </ol>
        <p>如果想换头像，只需把个人照片放到 <code>assets/</code> 目录，然后把 <code>profile.avatar</code> 改成对应的文件名就行。</p>
      `
    }
  ],

  projects: [
    {
      badge: "开源工具",
      title: "Citation Analysis",
      summary: "公开在 GitHub 上的文献引用分析小项目，用来辅助梳理与整理学术引用脉络。",
      tags: ["Python", "自动化", "GitHub"],
      url: "https://github.com/haungzhenyv/citation-analysis",
      linkText: "前往仓库"
    },
    {
      badge: "正在运行",
      title: "纸上客厅 · 个人主页",
      summary: "你现在正在浏览的站点。零外部构建工具，纯原生前端实现双主题阅读与全站秒搜。",
      tags: ["HTML/CSS", "Vanilla JS", "GitHub Pages"],
      url: "https://github.com/haungzhenyv/haungzhenyv.github.io",
      linkText: "查看源码"
    },
    {
      badge: "长期实验",
      title: "日常自动化脚本匣",
      summary: "持续收集把繁琐操作变简单的小脚本——文件批处理归档、格式转换与轻量阅读工具。",
      tags: ["效率流", "小工具", "CLI"],
      url: "https://github.com/haungzhenyv",
      linkText: "GitHub 主页"
    }
  ],

  shelf: [
    {
      type: "书籍",
      spineColor: "#B84A2E",
      title: "设计中的设计",
      creator: "原研哉",
      note: "为什么简单、克制与“留白”往往比堆砌更打动人。"
    },
    {
      type: "书籍",
      spineColor: "#4F6D5A",
      title: "黑客与画家",
      creator: "Paul Graham",
      note: "关于创造者的手艺精神、好奇心与独立思考。"
    },
    {
      type: "电影",
      spineColor: "#C08542",
      title: "完美的日子 (Perfect Days)",
      creator: "维姆·文德斯",
      note: "日复一日的日常里，把光影、磁带和植物看进眼底的从容。"
    },
    {
      type: "播客",
      spineColor: "#5C6B8A",
      title: "硬地骇客 / 独立创造者笔记",
      creator: "通勤 & 散步必听",
      note: "听普通人如何一步步做出小而美、真正解决问题的作品。"
    }
  ],

  gallery: [
    {
      id: "gal-garden",
      title: "Twilight Digital Garden",
      tag: "数字花园",
      caption: "磨砂玻璃与电光青神经光丝交织的暮色庭院，是这间线上客厅的视觉锚点。",
      image: "./assets/art-digital-garden.jpg"
    },
    {
      id: "gal-prism",
      title: "Co-pilot Neural Prism",
      tag: "思维棱镜",
      caption: "像折纸般精密的光学晶体悬浮于坐标蓝图之上，寓意把 AI 当成安静高效的副驾驶。",
      image: "./assets/art-ai-prism.jpg"
    },
    {
      id: "gal-sanctuary",
      title: "Midnight Study Sanctuary",
      tag: "深夜书房",
      caption: "落地窗外是流动的未来天际线，桌上一盏暖铜色台灯和几本纸书留住松弛感。",
      image: "./assets/art-night-sanctuary.jpg"
    },
    {
      id: "gal-avatar",
      title: "Night Desk Emblem",
      tag: "站主徽章",
      caption: "星图笔记、热茶与台灯构成的主页头像徽章，技术感里保留一点人间烟火。",
      image: "./assets/avatar-ai.jpg"
    }
  ]
};
