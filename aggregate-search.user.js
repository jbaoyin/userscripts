// ==UserScript==
// @name         聚合搜索
// @description  Brave/DDG/Google 悬浮工具栏：引擎切换、自动翻页、ESC 收起小圆点、深色模式、一键回顶与拖拽记忆。
// @version      3.1.0
// @author       jbaoyin
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAACXBIWXMAAAsTAAALEwEAmpwYAAAM6ElEQVR4nO1dCXhVxRX+X0hICCiEhCA0LA0iW4qIsglhX4QCYRVUUHYUkEU2WQuKRYTKvoNskiIEkE3DJvsimyAgIoq2tVYoRWyx1SIZv3M585w83gsvyZ17X17u/33zQV4yy51z58w5/zkzD3DgwIEDBw4cOHDgwIEDBw4CDPcD6ARgKoB3AZwD8AWAswA+BPA2gJEA6gMIsXuwwYwmALYB+BGA8LP8HcCbAMraPfhgQlUAu5VJ/hnAfgCjASTx70sBKA+gOoCnAMwGcEapcwvAYgCF7X6YnI6BAH7iSb0OYHwmJ/UxACuUNr4F0EDjeIMWoQBWK2/4XN47sopKAI4qq2VwllvKhXDxW02T9x2ANia1mwfAGAC3ue353Ne9EMIGwgQAmwB85aEKLwPYySr0UQQh3uCH/R5ADQ3tdwDwX+5jcQaWWBkey998GAxSDXqWjwB05VWe49EQQBo/bKLGfuoA+I8iFHWllOMVekuZZDKrpwBoCqC48vcFAMSzGb4EwDdKnRMAqiAH4z4AX/LDkB+hG3UB3OT+JgOIAjCHrTj67P8AlrIV5y/yAugF4JKi0noih2IUP8QhCx26JorquaEIYh6b0llFOIAZvNqpvIwchggA/+AJoQ3USjytbPR7ASSY2HZbdmRJKB2Rg/CcsjrsQDMArfy0urJiRKTxnkX7TY7AehYI6d9gxDx+PvKtAh5hrL/T2IIJRkSzGU+qsSICHI/w20OsbTBjBj8nOZgBjTY8UKLSgxk1+DlPIwBA9nljABMBvMNM7HUu0heYheBGKD8rqeZIuwZRguMR1+8Rt6BBtkTw4xQ/bwWrOybH6DUA/1Mm/UuO8nVmEi6GveMopiByA97nuSBtYRnimGATbFVQSLWalQMIYKTyvOjk6dKBluJfuNNPOILn4Fec5Lkxkw3wiZIArnKHHwAoCGvhAtAPwKcArgHYwQRiIG3q/2atQWpauxV1hIWxhfcQKxHCqtHTWLjNQgoE1OYx0SrRjklK3KAQrMcY6j9vWFjapFfHiYP7U8XTT3VQhWLpJuoDs3k8FPTSiiJMnKXZtHmXlNbczBlTxOXPz7jL8317SKGc9zOCdx9nrxQzeYxRTA/d5gCYVkzmh94Ae/Aq9d+kcYN0wqDy2acnRfnyD0mh9MxA3XVllSuDU4KDTL1MYoCncZsboRkhShzDLtN2P/W/cMGMuwRCZeb01+UE7/NSl8jMw1IIhQoVFAkJFUXBgver+9DMbI4vnmMit61IgnhEeZts9X43bUz2KpBPzh0TkZGRci8h9SpRTIaMH3igqJg7Z5q4dPEjow79+6dpr8l62Q2abVWyXLSjG3e2CvZhK41hzuypXgVCpXq1R+XEUnIDeD+hPGBRqWJ5cfzDPV7rDX1pgMjmZHbn+letypqUcXDS43bhJRpDUtLvfQpEsbi6cB3KoRKxRWJ8CoPKkkWzRTaY6BJKnN6y8K00d0kwdiGGdHRkZL60j08f9jqxPbp3lRM7FEBRYl1dLpd4a8kcn8KgMm7sCFlvYSbHRIbAdq5L7LZlkCvkjxZF3eI5G8QzK4VUphgxbJDXie3bp7uc2H68SYtWLZ/IUBhUHn44QdajBO7MoC/Xu8IvjGV4ljtO1thHZ4UDEkqKKR1N6AEgP3Not6KiCnldJR07tpH1xlHaT548ecTunZszFAZZbVznGvfhL8KZIqG6XwOYbqUFWo07pnxXHSAK35iYqEKFDJO0ePFinvTI9xxzIT0vevV89q7JrZv4uHpeRHR6sl2GwiBPv0iRGFlnRBbUVbISeJNlpxUpTmFKSiZtYmbiN/TWk64fP26kuHTxlHvCDh/cIUaOGCxKlSrpGeQSoaGhYteOTekmODbWPbkiPDyvOHRgu09hnDqxX1SoUE7+/bFs5OiGcth2urK5U1mgO2JovJkA+pjcLjG1IiYm2ufkfXHptFi5fIFo0CAx3aqpV7d2urdd/V3vXs/5bC959VLDJ+G/vcyxHTOQn5MbflRCEw9BE9pyJ8dNbreIfIApkyfecwNOWbtC1Kj+mDGZISEh4uyZO3sJ+SdSGLGxRdyfq4VWVIf2SSIkxCX/9iSvULNRgXk1wVn18bqo939yJ+S5m85T0USNHTPcWBH3Eszqt5cY/oP8mVYEtUGqb9HCme7Pz509apCRjRvVNwTI4/+BTXmd4QNiw/coYW0dgneTZ382ud0Q9pKNCatVs5pYn7LqnkJRCzmMVHfQwOfFyeP7xCsTR4uGDeuKiIgIT+PgBhOQZu+FvlSYTHjYriOF1XC2eGPNTPq+v2jP5wMFlcqVKxmbOun806cOZiiQw4d2igXzpxurq369Op5C8FX+ysfodJ7viFMirOS3mI4p3DiFTnWgIAei3IKRJS6uuGES165dUzRt0jCdylILEYbNn2hicFSLF80Sq1YsNMqsmW+IIYP7ixbNm4ro6MKeltsajSFXyQVe1WF5RSt7CcUXdCEPv1HqCad0pVnThplSa56W2+ZNa0SHDkkiLCxMtvmZJl3vUg6jagk1P8ONX9eYON2UnUGRN2+YSKxTSwwb+qLx9pNFRTT6kcO7jMl9f1uK+/+krsqVKys+2LXFb+GQN1/xV5/kOPtdZqMTt38BmiD5fwr85DO57QQXO6K0Cg7sS/U5mdOmTjKsp6pVqxg/079Ur3DhKJ+xE2+F9qj4+NJCk68lrdQr3P6DGto3yLTPuYO1Jh9PO0TtkjrJyAQmv0X6FNWqVTU+W75svlulFSiQX6x7Z4XfQnlr6VxZ9yD0IJnbf1FT+4YD9B13ssYku76q9NzPfXzE5+RR1oni4ImuXTq7f1erVnX350TXk5fvj0Ao6qioYh2Q7PByaESiIhSKe8dms72h1Fb3bs/4nLiJE0YZDiBbRwa5RwKSv393Q7L8vZC8F6k2f/YSxRzWgbrKPGlFAj8EdfYvDmm6spN71b9fb6+TRp68IowB8sB/yrqV6f6OzF4ejzsRnFRgRv5M+3atZZ1l0IPy3D6l4WpHcWWjF3zAPitIovply5Yx0nvUCXt55BDVb3iBfZY0EpAnd7U9daMUHK2g/i6X66YM55I3T7yW3J92bN8o2rCnz7SKLkKwmMJvWYJQZjizQ6+ESWOB+Ke9e7YZb3XPHu7wrFwZ7myYkiXivL7x9eu72eFRvN8ZCQ+yRESEi8h8+TxplebQh3JK5qclGK8EiGKzubFf9+IM3vIwSelCAMNH8SYQ2sy5HiVmg9Voaw4lqLGLrzjkq5vfqqmwzNpRSUkUMyMbvQSrva9ZOKleLqmh01iiVavmXgVCeVeUFJeB7R+lwYfKCL15LCut6Gy3EimzCnUN57FZI58bdevWLaRApJqzE0aSBluSWlFHsbCI67IKsbSnUIjXl0DGjhkmBUK5yXYiXCFMSZtoxQYbH/ok9U1etjeBjB41VAqEYjl2optV+0e4EiOhy8CsRlt6UKLTU99bf5dAKPNEN13hJ491XmdMxPMyMpm5YRfW3jFjIzhz5U4y9YXzx0TRorFSIJVtHN9UHsMZK26ge4E7o4tX7EI4W2TG5D9YJl4MHtTPCGTxZ2Rw2IX2bHnetupU7nglW9ButFYYaNXHKG3TeLooATa6ChdWCiRQblPLA6Ad5yEPtuksZCQnzskL0163svMh3Cml/ud2hAB4kkPB8hpBUumWQoZzaePKrSgLYBiAi4qqPMdHpC1HkwA4XaULAzl2sYg1QUcudGxhLBOoFzz2rG+YFbDtPt8yyhsRbNjrK+PFo9zkYxPtNSVIZAouPluRZvWhFQsgMzUP8F2/q9jnWcX5abQSHg8EIXgiJcAsLTPN1uzEdmyD5Pmv2GRm6iZNKdUpx2ELD35LsFxQjzt0i6Q8chxilDu0Uuy8b9Dk5A3BxGCOfaPkNwdQbP13JvFUPTiBogWsRaLmxDlL8FuOYQv+/o4JmTzdqh59GOXx1RBXLQ6AyU19HXI48vMBnDQl6aGPH2oskh2vLR5Z7yeUjBFdOVPe8GYAEaemoLHH2fMbfP/7aD7F1I0DR7PZ1le/zeZHvh2B4i3gc3o/sJAbWTT+szwWYiOCBi7+5oDUjM56KElqO5iyiPaVZsqUum7VVV55iSjiF5SIYTZ0JHu+C5mmHsg2f14/qPWjPFGpmr8QZp7yVUkOMkBpJYnuFehBPOcEp1mRIRIMaMnX9N3mFWe2it1qZUJbsGCAEgSizBOz7125puGSzKDHH3jyfjYpM3Est0fWXj0T2suVGK74O6uzaH1FKWmeP/FVUQ6ygSQlm53SNQf5yaVFcuKaPIx5w0IfJ+gRz1E7oewBy/g4chXOA45jvq0rh2XlUTwq7/FlzQ40WGB7/Qy9ynt+c8OXzAQEdT4cwGZOy/mWb6A4ywd2htjxDTgOHDhw4MCBAwcOHDiAxC+0C6yAFzwe5QAAAABJRU5ErkJggg
// @namespace    https://github.com/jbaoyin/userscripts
// @license      MIT
// @match        https://search.brave.com/search*
// @match        https://duckduckgo.com/*
// @match        https://html.duckduckgo.com/*
// @match        https://www.google.com/search*
// @match        https://www.google.com.hk/search*
// @match        https://www.google.co.jp/search*
// @grant        GM_xmlhttpRequest
// @connect      search.brave.com
// @connect      duckduckgo.com
// @connect      html.duckduckgo.com
// @connect      www.google.com
// @connect      www.google.com.hk
// @connect      www.google.co.jp
// @run-at       document-end
// @downloadURL  https://github.com/jbaoyin/userscripts/raw/refs/heads/main/aggregate-search.user.js
// @updateURL    https://github.com/jbaoyin/userscripts/raw/refs/heads/main/aggregate-search.user.js
// ==/UserScript==

!(function () {
  "use strict";

  const CONFIG = {
    MAX_DOM_RESULTS: 150,     // 页面内最多保留的结果数，超出后移除最旧的整页
    TIMEOUT: 10000,
    FAIL_LIMIT: 3,            // 连续失败达到此数后自动暂停翻页
    FETCH_DELAY: [400, 900],  // 请求前随机延迟区间，避免请求过于规律
    SCROLL_THRESHOLD: 600,    // 距底部小于此值时触发加载
    TRIGGER_COOLDOWN: 1200,
    RESET_GUARD: 1500,        // 新搜索/翻页后多久内不自动加载
    SCROLL_AFTER_RESET: 20,   // 重置后至少滚动此距离才重新武装自动翻页
    TICK_INTERVAL: 500        // URL 变化检测与兜底检查共用一个定时器
  };

  // 沿用旧版键名，升级后自动翻页开关与工具栏位置不丢失
  const KEY_AUTO = "sa_auto_v2.1";
  const KEY_POS = "sa_pos_v2.1";
  const KEY_COLLAPSED = "sa_collapsed_v3";

  const storage = {
    get(k, f) { try { const v = localStorage.getItem(k); return v !== null ? JSON.parse(v) : f; } catch { return f; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  const firstLink = el => el.querySelector("a[href]")?.href || null;

  // 顺序即工具栏顺序：Brave 第一，DDG 第二，Google 第三
  const ENGINES = [
    {
      name: "Brave", label: "🦁 Brave", color: "#FB542B",
      test: u => u.hostname === "search.brave.com",
      searchUrl: (q, range) => {
        const u = new URL("https://search.brave.com/search");
        u.searchParams.set("q", q);
        u.searchParams.set("source", "web");
        if (range) u.searchParams.set("tf", "p" + range);
        return u.toString();
      },
      // 时间筛选：Brave 用 tf=pd/pw/pm/py
      time: { param: "tf", to: r => "p" + r,
              from: v => /^p[dwmy]$/.test(v) ? v[1] : null },
      // Brave 用 offset 表示页码（0 起），每页约 20 条，上限 offset=9
      page: { param: "offset", step: 1, base: 0, max: 10 },
      results: doc => Array.from(doc.querySelectorAll("#results .snippet"))
        .filter(el => el.querySelector("a[href]")),
      container: doc => doc.querySelector("#results"),
      link: el => el.querySelector("a.result-header")?.href || firstLink(el),
      blocked: html => /captcha|are you a robot|unusual traffic/i.test(html)
        ? "Brave 触发了人机验证" : null
    },
    {
      name: "DDG", label: "🦆 DDG", color: "#FF9800",
      test: u => /(^|\.)duckduckgo\.com$/.test(u.hostname),
      searchUrl: (q, range) => {
        const u = new URL("https://duckduckgo.com/");
        u.searchParams.set("q", q);
        u.searchParams.set("ia", "web");
        if (range) u.searchParams.set("df", range);
        return u.toString();
      },
      // 时间筛选：DDG 用 df=d/w/m/y
      time: { param: "df", to: r => r,
              from: v => /^[dwmy]$/.test(v) ? v : null },
      // DDG 官方翻页依赖 vqd 令牌且有机器人检测，强行自动翻页只会频繁触发验证码，
      // 因此 DDG 只做引擎切换，不自动翻页
      page: null,
      results: doc => Array.from(doc.querySelectorAll(".result, .react-results--main .result")),
      container: doc => doc.querySelector(".results, .react-results--main, #links"),
      link: firstLink,
      blocked: () => null
    },
    {
      name: "Google", label: "🔍 Google", color: "#2196F3",
      test: u => /(^|\.)google\.(com|com\.hk|co\.jp)$/.test(u.hostname),
      searchUrl: (q, range) => {
        const u = new URL("https://www.google.com/search");
        u.searchParams.set("q", q);
        if (range) u.searchParams.set("tbs", "qdr:" + range);
        return u.toString();
      },
      // 时间筛选：Google 用 tbs=qdr:d/w/m/y（tbs 可能还带其他筛选，读写时只动 qdr 段）
      time: { param: "tbs", to: r => "qdr:" + r,
              from: v => { const m = /qdr:([dwmy])/.exec(v);
                            return m ? m[1] : (/qdr:/.test(v) ? null : ""); } },
      page: { param: "start", step: 10, base: 0, max: 25 },
      results: doc => {
        const primary = Array.from(doc.querySelectorAll(".MjjYud"));
        return (primary.length ? primary : Array.from(doc.querySelectorAll(".g")))
          .filter(el => el.querySelector("h3"));
      },
      container: doc => doc.querySelector("#rso, #search") ||
        doc.querySelector(".MjjYud, .g")?.parentElement,
      link: el => el.querySelector("h3")?.closest("a")?.href || firstLink(el),
      blocked: html => /\/sorry\/|unusual traffic|ServiceLogin|captcha/i.test(html)
        ? "Google 触发了人机验证/登录拦截" : null
    }
  ];

  const engine = ENGINES.find(e => e.test(location));
  if (!engine) return;
  const autoSupported = !!engine.page;

  // ---------- 状态 ----------
  let autoPage = storage.get(KEY_AUTO, true);
  let currentPage = 1;
  let totalCount = 0;
  let failCount = 0;
  let loading = false;
  let generation = 0;       // 每次重置递增，作废在途请求的结果
  let activeRequest = null;
  let lastTrigger = 0;
  let guardUntil = 0;
  let resetScrollY = window.scrollY;
  let armed = false;        // 重置后用户滚动过才武装，避免落页即连环加载
  let pendingCheck = false;
  const seenHrefs = new Set();

  // ---------- 工具 ----------
  const $ = id => document.getElementById(id);
  const query = () => new URLSearchParams(location.search).get("q") || "";

  // 统一时间范围："" 不限，d/w/m/y 一天/一周/一月/一年；
  // 返回 null 表示当前是自定义范围（如 Brave 自定义日期、Google 过去一小时），不高亮任何按钮
  function currentRange() {
    const v = new URLSearchParams(location.search).get(engine.time.param);
    if (v === null) return "";
    return engine.time.from(v);
  }

  // 在当前引擎内切换时间范围：只改时间参数、清掉页码，其余参数原样保留
  function applyRange(range) {
    if (range === currentRange()) return;
    const u = new URL(location.href);
    if (engine.name === "Google") {
      const parts = (u.searchParams.get("tbs") || "").split(",")
        .filter(part => part && !part.startsWith("qdr:"));
      if (range) parts.push("qdr:" + range);
      if (parts.length) u.searchParams.set("tbs", parts.join(","));
      else u.searchParams.delete("tbs");
    } else if (range) {
      u.searchParams.set(engine.time.param, engine.time.to(range));
    } else {
      u.searchParams.delete(engine.time.param);
    }
    if (engine.page) u.searchParams.delete(engine.page.param);
    location.href = u.toString();
  }

  function hrefKey(el) {
    const href = engine.link(el);
    if (!href) return null;
    try { return new URL(href, location.href).href.split("#")[0]; } catch { return href; }
  }

  function pageFromUrl() {
    if (!engine.page) return 1;
    const { param, step, base } = engine.page;
    const raw = parseInt(new URLSearchParams(location.search).get(param), 10) || 0;
    return Math.max(1, Math.floor((raw - base) / step) + 1);
  }

  function collectCurrentPage() {
    seenHrefs.clear();
    const items = engine.results(document);
    totalCount = items.length;
    items.forEach(el => { const h = hrefKey(el); if (h) seenHrefs.add(h); });
  }

  function isNearBottom() {
    const docHeight = Math.max(document.body?.scrollHeight || 0,
      document.documentElement?.scrollHeight || 0);
    return docHeight - (window.scrollY + window.innerHeight) < CONFIG.SCROLL_THRESHOLD;
  }

  function sanitize(node) {
    node.querySelectorAll("script, iframe, object, embed, form, link, meta").forEach(e => e.remove());
    // 克隆进来的图片全部懒加载、低优先级，避免翻几页后页面变重
    node.querySelectorAll("img").forEach(img => {
      img.loading = "lazy";
      img.decoding = "async";
      img.setAttribute("fetchpriority", "low");
    });
    node.querySelectorAll("video").forEach(v => { v.preload = "none"; v.removeAttribute("autoplay"); });
    node.querySelectorAll("*").forEach(e => {
      for (const attr of [...e.attributes]) {
        if (/^on/i.test(attr.name)) e.removeAttribute(attr.name);
        else if ((attr.name === "href" || attr.name === "src") &&
                 /^\s*javascript:/i.test(attr.value)) e.removeAttribute(attr.name);
      }
    });
    return node;
  }

  // ---------- 深色模式：跟随页面实际底色，其次系统偏好 ----------
  function detectDark() {
    for (const el of [document.body, document.documentElement]) {
      if (!el) continue;
      const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
      if (m && (m.length < 4 || parseFloat(m[3]) > 0)) {
        const [r, g, b] = m.map(Number);
        return (0.299 * r + 0.587 * g + 0.114 * b) < 128;
      }
    }
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  }

  const style = document.createElement("style");
  style.textContent = `
    #sa-bar { --bg:#fff; --bg2:#f5f5f5; --bg-on:#e8f5e8; --bd:#e0e0e0; --tx:#333; --tx2:#666;
      position:fixed; width:135px; background:var(--bg); border:1px solid var(--bd);
      border-radius:14px; font-size:12px; z-index:99999; box-shadow:0 6px 16px rgba(0,0,0,.2);
      font-family:system-ui,sans-serif; overflow:hidden; user-select:none; }
    #sa-bar.sa-dark { --bg:#2d2d2d; --bg2:#3a3a3a; --bg-on:#2d4a2d; --bd:#555; --tx:#e0e0e0; --tx2:#b0b0b0; }
    #sa-header { position:relative; text-align:center; padding:11px 0; cursor:move; touch-action:none; color:var(--tx); }
    #sa-min { position:absolute; top:3px; right:5px; width:20px; height:20px; border:0;
      background:transparent; color:var(--tx2); font-size:14px; line-height:1; cursor:pointer;
      border-radius:6px; padding:0; }
    #sa-min:hover { background:var(--bg2); color:var(--tx); }
    #sa-time { display:flex; border-top:1px solid var(--bd); }
    .sa-time-btn { flex:1; padding:7px 0; border:0; background:transparent; color:var(--tx2);
      font:inherit; font-size:10px; cursor:pointer; transition:background .15s; }
    .sa-time-btn:hover { background:var(--bg2); }
    .sa-time-btn.sa-active { background:var(--bg-on); color:var(--tx); font-weight:bold; }
    #sa-dot { position:fixed; width:38px; height:38px; border:0; border-radius:50%;
      background:linear-gradient(135deg,#667eea,#764ba2); color:#fff; font-size:17px;
      cursor:pointer; display:none; z-index:99999; box-shadow:0 4px 12px rgba(0,0,0,.25);
      touch-action:none; user-select:none; padding:0; }
    #sa-header .sa-title { font-size:14px; font-weight:bold; }
    #sa-header .sa-by { font-size:10px; color:var(--tx2); }
    .sa-btn { display:block; width:100%; padding:9px 0; text-align:center; cursor:pointer;
      border:0; border-top:1px solid var(--bd); background:transparent; color:var(--tx);
      font:inherit; transition:background .15s; }
    .sa-btn:hover:not(:disabled) { background:var(--bg2); }
    .sa-btn:disabled { color:#fff; font-weight:bold; cursor:default; }
    .sa-toggle { background:var(--bg2); }
    .sa-toggle.sa-on { background:var(--bg-on); }
    .sa-info { padding:7px; text-align:center; font-size:10px; color:var(--tx2);
      border-top:1px solid var(--bd); }
    #sa-tip { position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
      background:rgba(0,0,0,.85); color:#fff; padding:12px 20px; border-radius:8px;
      font-size:13px; z-index:100000; pointer-events:none; opacity:0;
      transition:opacity .3s; }
    .sa-spin { display:inline-block; width:10px; height:10px; border:2px solid rgba(255,255,255,.3);
      border-top-color:#fff; border-radius:50%; animation:sa-spin .8s linear infinite;
      margin-right:4px; vertical-align:middle; }
    @keyframes sa-spin { to { transform:rotate(360deg); } }
    .sa-page-header { margin:24px 0; padding:10px; text-align:center; font-weight:bold;
      border-radius:8px; background:rgba(127,127,127,.15); }
    .sa-page-block { list-style:none; }
    #sa-top { position:fixed; bottom:80px; right:30px; width:44px; height:44px; border:0;
      background:linear-gradient(135deg,#667eea,#764ba2); color:#fff; border-radius:50%;
      font-size:20px; cursor:pointer; display:none; z-index:99998;
      box-shadow:0 4px 12px rgba(0,0,0,.2); }
  `;
  document.head.appendChild(style);

  let toastTimer = null;
  function toast(msg, ms = 1500) {
    let tip = $("sa-tip");
    if (!tip) { tip = document.createElement("div"); tip.id = "sa-tip"; document.body.appendChild(tip); }
    tip.textContent = msg;
    tip.style.opacity = "1";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { tip.style.opacity = "0"; }, ms);
  }

  // ---------- 请求 ----------
  function fetchPage(url) {
    return new Promise((resolve, reject) => {
      const [min, max] = CONFIG.FETCH_DELAY;
      const delay = min + Math.random() * (max - min);
      let settled = false;
      const done = (err, val) => {
        if (settled) return;
        settled = true;
        if (activeRequest?.abort === abort) activeRequest = null;
        err ? reject(val) : resolve(val);
      };
      const abort = () => { try { req?.abort(); } catch {} done(true, new Error("aborted")); };
      let req = null;
      activeRequest = { abort };
      setTimeout(() => {
        if (settled) return;
        req = GM_xmlhttpRequest({
          method: "GET",
          url,
          timeout: CONFIG.TIMEOUT,
          headers: {
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
            "Referer": new URL(url).origin + "/"
          },
          onload: r => (r.status >= 200 && r.status < 300)
            ? done(false, r.responseText)
            : done(true, new Error("HTTP " + r.status)),
          onerror: e => done(true, new Error(e?.error || "network error")),
          ontimeout: () => done(true, new Error("timeout")),
          onabort: () => done(true, new Error("aborted"))
        });
      }, delay);
    });
  }

  // ---------- 自动翻页 ----------
  function updatePageInfo(loadingPage) {
    const el = $("sa-pg");
    if (!el) return;
    el.innerHTML = loadingPage
      ? `<span class="sa-spin"></span>加载第 ${loadingPage} 页`
      : `📄 第 ${currentPage} 页`;
  }

  function pauseAuto(msg) {
    autoPage = false;
    storage.set(KEY_AUTO, autoPage);
    renderToggle();
    toast(`⚠️ ${msg}，已暂停自动翻页`, 3500);
  }

  function insertBlock(items, next) {
    const container = engine.container(document);
    if (!container) throw new Error("找不到结果容器");
    const tag = /^(OL|UL)$/.test(container.tagName) ? "li" : "div";
    const block = document.createElement(tag);
    block.className = "sa-page-block";
    block.dataset.count = items.length;
    const head = document.createElement("div");
    head.className = "sa-page-header";
    head.textContent = `━━━ 第 ${next} 页 ━━━`;
    block.appendChild(head);
    items.forEach(item => block.appendChild(sanitize(item.cloneNode(true))));
    container.appendChild(block);

    totalCount += items.length;
    while (totalCount > CONFIG.MAX_DOM_RESULTS) {
      const blocks = container.querySelectorAll(".sa-page-block");
      if (blocks.length <= 1) break;
      totalCount = Math.max(0, totalCount - (parseInt(blocks[0].dataset.count, 10) || 0));
      blocks[0].remove();
    }
  }

  async function loadNext() {
    const myGen = generation;
    const next = currentPage + 1;
    loading = true;
    updatePageInfo(next);
    try {
      const u = new URL(location.href);
      const { param, step, base } = engine.page;
      u.searchParams.set(param, String((next - 1) * step + base));
      if (engine.name === "Brave") u.searchParams.set("source", "web");

      const html = await fetchPage(u.toString());
      if (myGen !== generation) return;

      const doc = new DOMParser().parseFromString(html, "text/html");
      const rawItems = engine.results(doc);
      if (!rawItems.length) {
        const blockedMsg = engine.blocked(html);
        if (blockedMsg) return pauseAuto(blockedMsg);
        throw new Error("无结果");
      }
      const newItems = rawItems.filter(el => {
        const h = hrefKey(el);
        if (!h || seenHrefs.has(h)) return false;
        seenHrefs.add(h);
        return true;
      });
      if (!newItems.length) throw new Error("结果全部重复");

      insertBlock(newItems, next);
      currentPage = next;
      failCount = 0;
      lastTrigger = Date.now() + CONFIG.TRIGGER_COOLDOWN;
    } catch (e) {
      if (myGen !== generation || e.message === "aborted") return;
      if (++failCount >= CONFIG.FAIL_LIMIT) pauseAuto(`${engine.name} 响应受限`);
      else toast(`❌ 翻页失败: ${e.message}`);
    } finally {
      if (myGen === generation) {
        loading = false;
        updatePageInfo();
        if (pendingCheck) { pendingCheck = false; setTimeout(() => tryLoad(), 200); }
      }
    }
  }

  function tryLoad(fromInit = false) {
    if (!autoSupported || !autoPage) return;
    if (loading) { pendingCheck = true; return; }
    if (currentPage >= engine.page.max) return;
    if (Date.now() < guardUntil) return;
    if (!armed && !fromInit) return;
    if (!isNearBottom()) return;
    const now = Date.now();
    if (now - lastTrigger < CONFIG.TRIGGER_COOLDOWN) return;
    lastTrigger = now;
    loadNext();
  }

  function resetState() {
    generation++;
    activeRequest?.abort();
    activeRequest = null;
    loading = false;
    failCount = 0;
    armed = false;
    pendingCheck = false;
    guardUntil = Date.now() + CONFIG.RESET_GUARD;
    resetScrollY = window.scrollY;
    document.querySelectorAll(".sa-page-block").forEach(el => el.remove());
    currentPage = pageFromUrl();
    collectCurrentPage();
    updatePageInfo();
    applyTheme();
    renderTime();
  }

  // ---------- 工具栏 ----------
  const bar = document.createElement("div");
  bar.id = "sa-bar";
  bar.innerHTML = `<div id="sa-header"><div class="sa-title">聚合搜索</div>` +
    `<div class="sa-by">by jbaoyin</div>` +
    `<button id="sa-min" type="button" title="收起成小圆点（ESC）">—</button></div>`;

  ENGINES.forEach(eng => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sa-btn";
    btn.textContent = eng.label;
    if (eng === engine) {
      btn.disabled = true;
      btn.style.background = eng.color;
    } else {
      btn.onclick = () => {
        const q = query(); // 点击时现读，避免页面内换词后跳错
        if (!q) return toast("未检测到有效搜索词");
        // 只带搜索词和时间范围，不串其他引擎的参数
        location.href = eng.searchUrl(q, currentRange() || "");
      };
    }
    bar.appendChild(btn);
  });

  // 时间筛选行：不限 / 一天 / 一周 / 一月 / 一年，切换引擎时自动翻译参数带过去
  const RANGES = [["", "不限"], ["d", "一天"], ["w", "一周"], ["m", "一月"], ["y", "一年"]];
  const timeRow = document.createElement("div");
  timeRow.id = "sa-time";
  const timeBtns = RANGES.map(([range, label]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sa-time-btn";
    btn.textContent = label;
    btn.onclick = () => applyRange(range);
    timeRow.appendChild(btn);
    return { range, btn };
  });
  bar.appendChild(timeRow);
  function renderTime() {
    const cur = currentRange();
    timeBtns.forEach(({ range, btn }) =>
      btn.classList.toggle("sa-active", range === cur));
  }
  renderTime();

  let toggleBtn = null;
  function renderToggle() {
    if (!toggleBtn) return;
    toggleBtn.textContent = `🔄 翻页: ${autoPage ? "ON" : "OFF"}`;
    toggleBtn.classList.toggle("sa-on", autoPage);
  }
  if (autoSupported) {
    toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "sa-btn sa-toggle";
    toggleBtn.onclick = () => {
      autoPage = !autoPage;
      failCount = 0;
      storage.set(KEY_AUTO, autoPage);
      renderToggle();
      if (autoPage) { armed = true; tryLoad(); }
    };
    renderToggle();
    bar.appendChild(toggleBtn);

    const pgInfo = document.createElement("div");
    pgInfo.id = "sa-pg";
    pgInfo.className = "sa-info";
    bar.appendChild(pgInfo);
  }

  function applyTheme() { bar.classList.toggle("sa-dark", detectDark()); }
  applyTheme();
  window.matchMedia?.("(prefers-color-scheme: dark)")
    .addEventListener?.("change", applyTheme);

  // 位置：恢复记忆并夹回视口内（工具栏和小圆点共用同一位置）
  function clampEl(el) {
    const maxX = Math.max(0, window.innerWidth - el.offsetWidth);
    const maxY = Math.max(0, window.innerHeight - el.offsetHeight);
    el.style.left = `${Math.min(Math.max(0, parseInt(el.style.left, 10) || 0), maxX)}px`;
    el.style.top = `${Math.min(Math.max(0, parseInt(el.style.top, 10) || 0), maxY)}px`;
  }
  function clampPos() { clampEl(bar.style.display === "none" ? dot : bar); }
  function savePos(el) {
    storage.set(KEY_POS, { x: parseInt(el.style.left, 10), y: parseInt(el.style.top, 10) });
  }
  const savedPos = storage.get(KEY_POS, null);
  if (savedPos) {
    bar.style.left = `${Math.round(savedPos.x)}px`;
    bar.style.top = `${Math.round(savedPos.y)}px`;
  } else {
    bar.style.left = "10px";
    bar.style.top = `${Math.round(window.innerHeight / 2 - 90)}px`;
  }
  document.body.appendChild(bar);

  // 收起成小圆点：点圆点展开，圆点可拖拽，收起状态会被记住
  const dot = document.createElement("button");
  dot.id = "sa-dot";
  dot.type = "button";
  dot.textContent = "🔍";
  dot.title = "展开聚合搜索（ESC）";
  document.body.appendChild(dot);

  let collapsed = storage.get(KEY_COLLAPSED, false);
  function renderCollapsed(syncPos = true) {
    if (syncPos) {
      const src = collapsed ? bar : dot;
      const dst = collapsed ? dot : bar;
      dst.style.left = src.style.left;
      dst.style.top = src.style.top;
    }
    bar.style.display = collapsed ? "none" : "";
    dot.style.display = collapsed ? "block" : "none";
    clampPos();
  }
  function setCollapsed(v) {
    collapsed = v;
    storage.set(KEY_COLLAPSED, collapsed);
    renderCollapsed();
  }
  renderCollapsed(false);

  const minBtn = $("sa-min");
  minBtn.addEventListener("pointerdown", e => e.stopPropagation()); // 别触发标题栏拖拽
  minBtn.onclick = () => setCollapsed(true);

  // 小圆点：拖动移位，轻点展开（移动小于 5px 算点击）
  dot.addEventListener("pointerdown", e => {
    const r = dot.getBoundingClientRect();
    const dx = e.clientX - r.left, dy = e.clientY - r.top;
    const startX = e.clientX, startY = e.clientY;
    let moved = false;
    dot.setPointerCapture(e.pointerId);
    const move = ev => {
      if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 5) moved = true;
      if (!moved) return;
      dot.style.left = `${ev.clientX - dx}px`;
      dot.style.top = `${ev.clientY - dy}px`;
      clampEl(dot);
    };
    const up = () => {
      dot.removeEventListener("pointermove", move);
      dot.removeEventListener("pointerup", up);
      if (moved) savePos(dot);
      else setCollapsed(false);
    };
    dot.addEventListener("pointermove", move);
    dot.addEventListener("pointerup", up);
    e.preventDefault();
  });

  // 拖拽（Pointer Events，鼠标触摸统一）
  const header = $("sa-header");
  header.addEventListener("pointerdown", e => {
    const r = bar.getBoundingClientRect();
    const dx = e.clientX - r.left, dy = e.clientY - r.top;
    header.setPointerCapture(e.pointerId);
    const move = ev => {
      bar.style.left = `${ev.clientX - dx}px`;
      bar.style.top = `${ev.clientY - dy}px`;
      clampPos();
    };
    const up = () => {
      header.removeEventListener("pointermove", move);
      header.removeEventListener("pointerup", up);
      savePos(bar);
    };
    header.addEventListener("pointermove", move);
    header.addEventListener("pointerup", up);
    e.preventDefault();
  });

  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && !e.isComposing) setCollapsed(!collapsed);
  });
  window.addEventListener("resize", clampPos);

  // 一键回顶
  const topBtn = document.createElement("button");
  topBtn.id = "sa-top";
  topBtn.type = "button";
  topBtn.textContent = "⬆";
  topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  document.body.appendChild(topBtn);

  // ---------- 事件与定时器 ----------
  let scrollTimer = null;
  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
    if (!autoSupported) return;
    if (Math.abs(window.scrollY - resetScrollY) >= CONFIG.SCROLL_AFTER_RESET) armed = true;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => tryLoad(), CONFIG.TICK_INTERVAL / 2);
  }, { passive: true });

  // SPA 内换词/翻页时 URL 会变但不刷新，检测到就重置；
  // 同一定时器顺带做兜底检查（页面变短、内容异步加载后也能触发）
  let lastUrl = location.href;
  setInterval(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      setTimeout(resetState, 300);
    } else {
      tryLoad();
    }
  }, CONFIG.TICK_INTERVAL);

  window.addEventListener("beforeunload", () => activeRequest?.abort());

  // 初始化
  currentPage = pageFromUrl();
  collectCurrentPage();
  updatePageInfo();
  if (autoSupported) setTimeout(() => tryLoad(true), 1200);
})();
