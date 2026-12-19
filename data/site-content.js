/**
 * ============================================================
 *  HZY · 晴空小站 配置文件（改这里即可更新内容）
 * ============================================================
 *  - 发布新随笔：在 posts 数组最前面新增一个对象
 *  - 换头像或风景图：放到 assets/ 并修改对应路径
 * ============================================================
 */

window.SITE_DATA = {
  site: {
    title: "HZY · 晴空小站",
    brandName: "晴空小站",
    avatar: "./assets/anime-avatar.jpg",
    bannerDay: "./assets/anime-sky-scenery.jpg",
    bannerNight: "./assets/anime-twilight-stars.jpg",
    github: "https://github.com/haungzhenyv"
  },

  posts: [
    {
      id: "sunny-window-notes",
      title: "晴天窗边的阅读与排版笔记",
      date: "2026-12-19",
      category: "随笔",
      readTime: "2 分钟",
      cover: "./assets/anime-study-window.jpg",
      excerpt: "干净的页面和晴朗的窗口一样，少一点干扰，留足呼吸感，看东西才更舒服。",
      content: `
        <p>相比满屏堆满炫光特效的深色界面，清爽的浅蓝晴空与留白反而更耐看。</p>
        <p>把首页改成简洁的搜索入口，去掉多余的文字，只留真正用得上的搜索工具、几张喜欢的风景画和安静的笔记区。</p>
      `
    },
    {
      id: "seaside-summer-clouds",
      title: "把海边积雨云放进首页背景",
      date: "2026-12-14",
      category: "日常",
      readTime: "2 分钟",
      cover: "./assets/anime-sky-scenery.jpg",
      excerpt: "蓝天、白云、电车和一点海风，每天打开浏览器第一眼就轻松不少。",
      content: `
        <p>白天打开是晴空海岸与海边道口，切到星夜模式就会换成黄昏山坡与流星。</p>
        <p>背景上只留了很轻的樱花花瓣和微光星点，不抢视线，也能给纯静态页面增加一点呼吸感。</p>
      `
    },
    {
      id: "twilight-starry-mode",
      title: "黄昏切换星夜：晚间护眼阅读",
      date: "2026-12-10",
      category: "折腾",
      readTime: "2 分钟",
      cover: "./assets/anime-twilight-stars.jpg",
      excerpt: "右上角点一下「星夜模式」，整页自动切换成柔和的靛蓝黄昏与星空配色。",
      content: `
        <p>夜晚看纯白页面容易刺眼，星夜模式保留了清透的靛蓝与樱粉点缀，让搜索、查文献和读文字都更柔和。</p>
        <p>主题偏好会自动保存在浏览器本地，下次打开直接沿用你上次选的风格。</p>
      `
    },
    {
      id: "how-to-publish-new-post",
      title: "备忘：30 秒更新随笔或插画",
      date: "2026-12-01",
      category: "指南",
      readTime: "2 分钟",
      cover: "./assets/anime-avatar.jpg",
      excerpt: "不需要数据库或后台，直接修改 data/site-content.js 并推送到 GitHub 即可更新。",
      content: `
        <ol>
          <li>打开本地 <code>d:\\haungzhenyv.github.io\\data\\site-content.js</code>；</li>
          <li>在 <code>posts</code> 或 <code>gallery</code> 数组顶部添加新条目，图片放到 <code>assets/</code>；</li>
          <li>执行 <code>git add .</code> → <code>git commit -m "update"</code> → <code>git push</code>，约 30 秒后刷新生效。</li>
        </ol>
      `
    }
  ],

  gallery: [
    {
      id: "gal-seaside",
      title: "晴空海边道口",
      tag: "日间横幅",
      caption: "夏日下午的积雨云、海岸线与铁道口。",
      image: "./assets/anime-sky-scenery.jpg"
    },
    {
      id: "gal-desk",
      title: "午后窗边书桌",
      tag: "日常风景",
      caption: "微风吹起白纱帘，柠檬冰茶与安静的桌面。",
      image: "./assets/anime-study-window.jpg"
    },
    {
      id: "gal-twilight",
      title: "星夜海港黄昏",
      tag: "星夜横幅",
      caption: "海边小镇灯火初亮，流星划过粉紫暮空。",
      image: "./assets/anime-twilight-stars.jpg"
    },
    {
      id: "gal-avatar",
      title: "晴空耳机少年",
      tag: "站标头像",
      caption: "晴蓝天空下的清爽头像，伴着两片樱花。",
      image: "./assets/anime-avatar.jpg"
    }
  ],

  shelf: [
    {
      type: "工具",
      spineColor: "#3B82F6",
      title: "Citation Analysis",
      creator: "GitHub 开源仓库",
      note: "辅助整理与梳理文献引用脉络的小项目。",
      url: "https://github.com/haungzhenyv/citation-analysis"
    },
    {
      type: "书籍",
      spineColor: "#EC6F8F",
      title: "设计中的设计",
      creator: "原研哉",
      note: "关于简单、克制与留白的经典读物。"
    },
    {
      type: "电影",
      spineColor: "#10B981",
      title: "完美的日子",
      creator: "维姆·文德斯",
      note: "安静记录光影、音乐与日常的温柔片子。"
    },
    {
      type: "书籍",
      spineColor: "#818CF8",
      title: "黑客与画家",
      creator: "Paul Graham",
      note: "保持好奇心，做出自己真心喜欢的东西。"
    }
  ]
};
