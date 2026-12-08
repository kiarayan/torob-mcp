// The Persian landing page served by worker.ts (GET /) and by index.ts --http.
// One owner, so the two transports cannot drift apart in what they show.
// Generated from ../landing/torob-landing-preview.html - edit that file, then run: node scripts/gen-landing.mjs
 export const LANDING = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Torob MCP — قیمت واقعی، در دستیار هوشمند شما</title>
<link rel="canonical" href="https://torob-mcp.mmdju3.workers.dev/">
<meta name="robots" content="index, follow">
<meta name="keywords" content="ترب MCP, Torob MCP, MCP سرور ترب, اتصال ترب به هوش مصنوعی, قیمت ترب, مقایسه قیمت, جستجوی ترب">
<meta property="og:locale" content="fa_IR">
<meta property="og:locale:alternate" content="en_US">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Torob MCP">
<link rel="manifest" href='data:application/manifest+json,%7B%22name%22%3A%22Torob%20MCP%22%2C%22short_name%22%3A%22Torob%20MCP%22%2C%22display%22%3A%22standalone%22%2C%22dir%22%3A%22rtl%22%2C%22lang%22%3A%22fa%22%2C%22start_url%22%3A%22.%22%2C%22background_color%22%3A%22%23f6f6f8%22%2C%22theme_color%22%3A%22%23e5122e%22%7D'>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"WebSite","name":"Torob MCP","alternateName":"ترب MCP","url":"https://torob-mcp.mmdju3.workers.dev/","description":"پل بین ترب و دستیار هوشمند شما — جست‌وجو، مقایسه و قیمت واقعی، بدون کلید و لاگین.","inLanguage":["fa","en"]}
</script>
<meta name="description" content="پل بین ترب و دستیار هوشمند شما — جست‌وجو، مقایسه، تاریخچهٔ قیمت و ارزان‌ترین فروشنده، بدون کلید API و بدون لاگین.">
<meta name="theme-color" id="tcm" content="#f6f6f8">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Torob MCP">
<meta property="og:title" content="Torob MCP — قیمت واقعی، در دستیار هوشمند شما">
<meta property="og:description" content="پل بین ترب و دستیار هوشمند شما — جست‌وجو، مقایسه، تاریخچهٔ قیمت و ارزان‌ترین فروشنده، بدون کلید API و بدون لاگین.">
<meta property="og:url" content="https://torob-mcp.mmdju3.workers.dev/">
<meta property="og:image" content="https://torob-mcp.mmdju3.workers.dev/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Torob MCP">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Torob MCP — قیمت واقعی، در دستیار هوشمند شما">
<meta name="twitter:description" content="پل بین ترب و دستیار هوشمند شما — جست‌وجو، مقایسه، تاریخچهٔ قیمت و ارزان‌ترین فروشنده، بدون کلید API و بدون لاگین.">
<meta name="twitter:image" content="https://torob-mcp.mmdju3.workers.dev/og.png">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='18' fill='%23e5122e'/%3E%3Cpath d='M17 23h30M32 23v22' stroke='%23fff' stroke-width='6' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="apple-touch-icon" href="/og.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<style>
  @font-face {
    font-family: "Doran"; font-style: normal; font-weight: 400; font-display: swap;
    src: url("/doran-400.woff2") format("woff2");
  }
  @font-face {
    font-family: "Doran"; font-style: normal; font-weight: 500; font-display: swap;
    src: url("/doran-500.woff2") format("woff2");
  }
  @font-face {
    font-family: "Doran"; font-style: normal; font-weight: 700; font-display: swap;
    src: url("/doran-700.woff2") format("woff2");
  }
  @font-face {
    font-family: "Doran"; font-style: normal; font-weight: 800; font-display: swap;
    src: url("/doran-800.woff2") format("woff2");
  }

  :root {
    --brand: #e5122e;
    --brand-2: #ff4d63;
    --brand-3: #9e0d20;
    --amber: #ffb020;
    --mint: #12b981;
    --ink: #12121a;
    --muted: #61616e;
    --faint: #8c8c99;
    --bg: #f5f5f8;
    --bg-2: #ffffff;
    --card: rgba(255, 255, 255, .82);
    --card-solid: #ffffff;
    --line: rgba(18, 18, 26, .08);
    --line-strong: rgba(18, 18, 26, .14);
    --shadow-sm: 0 1px 2px rgba(18, 18, 26, .05), 0 4px 14px rgba(18, 18, 26, .05);
    --shadow: 0 2px 6px rgba(18, 18, 26, .05), 0 18px 44px rgba(18, 18, 26, .09);
    --shadow-lg: 0 8px 24px rgba(18, 18, 26, .09), 0 40px 90px rgba(18, 18, 26, .16);
    --glow: 0 20px 60px rgba(229, 18, 46, .22);
    --radius: 20px;
    --radius-sm: 14px;
    --maxw: 1180px;
    --grid: rgba(18, 18, 26, .055);
    --code-bg: #131320;
    --nav-bg: rgba(255, 255, 255, .72);
    --font: "Doran", "Vazirmatn", system-ui, -apple-system, sans-serif;
    --font-latin: "Outfit", "Doran", system-ui, sans-serif;
    --font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    color-scheme: light;
  }
  html[data-theme="dark"] {
    --ink: #f4f4f7;
    --muted: #a5a5b4;
    --faint: #7c7c8c;
    --bg: #08080d;
    --bg-2: #0e0e15;
    --card: rgba(22, 22, 31, .72);
    --card-solid: #14141d;
    --line: rgba(255, 255, 255, .09);
    --line-strong: rgba(255, 255, 255, .16);
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, .5), 0 4px 16px rgba(0, 0, 0, .35);
    --shadow: 0 2px 8px rgba(0, 0, 0, .45), 0 22px 50px rgba(0, 0, 0, .5);
    --shadow-lg: 0 10px 30px rgba(0, 0, 0, .55), 0 50px 110px rgba(0, 0, 0, .6);
    --glow: 0 24px 70px rgba(229, 18, 46, .35);
    --grid: rgba(255, 255, 255, .06);
    --code-bg: #0b0b12;
    --nav-bg: rgba(12, 12, 18, .68);
    color-scheme: dark;
  }

  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    font-family: var(--font);
    background: var(--bg);
    color: var(--ink);
    line-height: 1.9;
    font-size: 16px;
    overflow-x: hidden;
    overflow-x: clip;
    transition: background-color .35s ease, color .35s ease;
  }
  img, svg { display: block; max-width: 100%; }
  a { color: inherit; text-decoration: none; }
  button { font-family: inherit; }
  ::selection { background: rgba(229, 18, 46, .18); }
  .wrap { width: 100%; max-width: var(--maxw); margin-inline: auto; padding-inline: 22px; }
  .mono { font-family: var(--font-mono); direction: ltr; unicode-bidi: isolate; }
  .latin { font-family: var(--font-latin); direction: ltr; unicode-bidi: isolate; }
  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
  }

  /* ---------- ambient background ---------- */
  .aurora { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .aurora i {
    position: absolute; display: block; border-radius: 50%; filter: blur(70px);
    opacity: .55; will-change: transform;
  }
  html[data-theme="dark"] .aurora i { opacity: .42; }
  .aurora .a1 { width: 620px; height: 620px; top: -220px; right: -140px; background: radial-gradient(circle, rgba(255, 77, 99, .55), transparent 68%); animation: drift1 26s ease-in-out infinite; }
  .aurora .a2 { width: 560px; height: 560px; top: 120px; left: -200px; background: radial-gradient(circle, rgba(255, 176, 32, .32), transparent 70%); animation: drift2 32s ease-in-out infinite; }
  .aurora .a3 { width: 700px; height: 700px; bottom: -300px; right: 30%; background: radial-gradient(circle, rgba(229, 18, 46, .3), transparent 70%); animation: drift1 38s ease-in-out infinite reverse; }
  @keyframes drift1 { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(-40px, 50px, 0) scale(1.12); } }
  @keyframes drift2 { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(50px, -40px, 0) scale(1.08); } }
  .page-grid {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px);
    background-size: 64px 64px;
    mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #000 10%, transparent 78%);
    -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #000 10%, transparent 78%);
  }
  main, header, footer { position: relative; z-index: 1; }

  /* ---------- scroll progress ---------- */
  #prog {
    position: fixed; top: 0; right: 0; height: 2px; width: 0;
    background: linear-gradient(90deg, var(--brand-3), var(--brand-2));
    z-index: 60; transition: width .1s linear;
    box-shadow: 0 0 12px rgba(229, 18, 46, .6);
  }

  /* ---------- nav ---------- */
  .nav-shell { position: sticky; top: 0; z-index: 50; padding: 14px 0; }
  .nav {
    display: flex; align-items: center; gap: 14px;
    padding: 9px 12px 9px 18px;
    border: 1px solid var(--line);
    background: var(--nav-bg);
    -webkit-backdrop-filter: blur(18px) saturate(170%);
    backdrop-filter: blur(18px) saturate(170%);
    border-radius: 999px;
    box-shadow: var(--shadow-sm);
    transition: box-shadow .3s ease, border-color .3s ease, background .3s ease;
  }
  .nav.stuck { box-shadow: var(--shadow); border-color: var(--line-strong); }
  .brand { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 16px; white-space: nowrap; }
  .mark {
    width: 34px; height: 34px; border-radius: 11px; flex: none;
    background: linear-gradient(140deg, var(--brand-2), var(--brand) 45%, var(--brand-3));
    display: grid; place-items: center; color: #fff;
    box-shadow: 0 6px 16px rgba(229, 18, 46, .35), inset 0 1px 0 rgba(255, 255, 255, .35);
  }
  .mark svg { width: 18px; height: 18px; }
  .brand b { font-family: var(--font-latin); font-weight: 700; letter-spacing: -.02em; }
  .brand span { font-size: 11px; font-weight: 500; color: var(--muted); padding-inline-start: 8px; border-inline-start: 1px solid var(--line); }
  .nav-links { display: flex; gap: 2px; margin-inline-start: auto; }
  .nav-links a {
    font-size: 13.5px; font-weight: 500; color: var(--muted);
    padding: 7px 13px; border-radius: 999px; transition: color .2s, background .2s;
    white-space: nowrap;
  }
  .nav-links a:hover { color: var(--ink); background: rgba(229, 18, 46, .07); }
  .nav-links a.active { color: var(--brand); background: rgba(229, 18, 46, .09); font-weight: 700; }
  .nav-actions { display: flex; align-items: center; gap: 8px; }
  .icon-btn {
    width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--line);
    background: transparent; color: var(--muted); cursor: pointer;
    display: grid; place-items: center; transition: .2s;
  }
  .icon-btn:hover { color: var(--ink); border-color: var(--line-strong); transform: translateY(-1px); }
  .icon-btn svg { width: 17px; height: 17px; fill: currentColor; }
  .gh-btn {
    display: inline-flex; align-items: center; gap: 7px;
    height: 36px; padding: 0 14px; border-radius: 999px;
    background: var(--ink); color: var(--bg);
    font-size: 13px; font-weight: 600; white-space: nowrap;
    border: 1px solid transparent; transition: transform .2s, box-shadow .2s;
  }
  .gh-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 20px rgba(0, 0, 0, .22); }
  .gh-btn svg { width: 16px; height: 16px; fill: currentColor; }
  .gh-btn .pill {
    font-family: var(--font-latin); font-size: 11px; font-weight: 600;
    background: rgba(128, 128, 150, .28); border-radius: 999px; padding: 1px 7px; min-width: 22px; text-align: center;
  }
  .nav-toggle { display: none; }

  /* ---------- hero ---------- */
  .hero { padding: 62px 0 34px; position: relative; }
  .hero-grid {
    display: grid; grid-template-columns: 1.02fr .98fr; gap: 40px; align-items: center;
  }
  .eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 12px; font-weight: 600; color: var(--brand);
    background: rgba(229, 18, 46, .08);
    border: 1px solid rgba(229, 18, 46, .16);
    padding: 5px 13px 5px 9px; border-radius: 999px; margin-bottom: 20px;
  }
  html[data-theme="dark"] .eyebrow { background: rgba(229, 18, 46, .14); border-color: rgba(255, 77, 99, .26); color: #ff8090; }
  .eyebrow .live {
    width: 7px; height: 7px; border-radius: 50%; background: var(--mint);
    box-shadow: 0 0 0 3px rgba(18, 185, 129, .18); animation: pulse 2.4s ease-in-out infinite;
  }
  @keyframes pulse { 0%,100% { box-shadow: 0 0 0 3px rgba(18,185,129,.18); } 50% { box-shadow: 0 0 0 7px rgba(18,185,129,.03); } }
  h1.hero-title {
    font-size: clamp(34px, 4.6vw, 58px); font-weight: 800; line-height: 1.32;
    margin: 0 0 18px; letter-spacing: -.01em;
  }
  h1.hero-title .grad {
    background: linear-gradient(115deg, var(--brand-2) 0%, var(--brand) 42%, var(--brand-3) 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
    position: relative; display: inline-block;
  }
  html[data-theme="dark"] h1.hero-title .grad { background: linear-gradient(115deg, #ff8b99, #ff4d63 45%, #ff2d4a 100%); -webkit-background-clip: text; background-clip: text; }
  .hero-sub { font-size: clamp(15px, 1.5vw, 17.5px); color: var(--muted); margin: 0 0 26px; max-width: 44ch; line-height: 2.05; }
  .hero-sub b { color: var(--ink); font-weight: 700; }
  .cta-row { display: flex; flex-wrap: wrap; gap: 11px; align-items: center; }
  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    height: 50px; padding: 0 26px; border-radius: 999px;
    font-size: 14.5px; font-weight: 700; cursor: pointer; border: 1px solid transparent;
    position: relative; overflow: hidden; transition: transform .22s cubic-bezier(.2,.7,.3,1), box-shadow .22s, background .22s;
    white-space: nowrap;
  }
  .btn svg { width: 17px; height: 17px; fill: currentColor; flex: none; }
  .btn-primary {
    color: #fff; background: linear-gradient(135deg, var(--brand-2), var(--brand) 55%, var(--brand-3));
    box-shadow: 0 10px 26px rgba(229, 18, 46, .32), inset 0 1px 0 rgba(255, 255, 255, .28);
  }
  .btn-primary::after {
    content: ""; position: absolute; inset: 0;
    background: linear-gradient(100deg, transparent 20%, rgba(255, 255, 255, .45) 48%, transparent 72%);
    transform: translateX(-140%); transition: transform .7s ease;
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 16px 36px rgba(229, 18, 46, .42), inset 0 1px 0 rgba(255, 255, 255, .3); }
  .btn-primary:hover::after { transform: translateX(140%); }
  .btn-ghost {
    background: var(--card-solid); color: var(--ink);
    border-color: var(--line-strong); box-shadow: var(--shadow-sm);
  }
  .btn-ghost:hover { transform: translateY(-2px); box-shadow: var(--shadow); }
  .hero-meta { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 26px; }
  .chip {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 12px; font-weight: 500; color: var(--muted);
    background: var(--card); border: 1px solid var(--line);
    padding: 5px 12px; border-radius: 999px; backdrop-filter: blur(8px);
  }
  .chip svg { width: 13px; height: 13px; fill: var(--brand); flex: none; }
  .chip b { font-family: var(--font-latin); font-weight: 700; color: var(--ink); }

  .compat {
    display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
    margin-top: 18px; padding-top: 18px; border-top: 1px dashed var(--line);
  }
  .compat .lbl { font-size: 11.5px; color: var(--faint); font-weight: 500; }
  .compat .c {
    display: inline-flex; align-items: center; gap: 6px;
    font-family: var(--font-latin); font-size: 11.5px; font-weight: 600; color: var(--muted);
    border: 1px solid var(--line); border-radius: 9px; padding: 3px 10px;
    background: var(--card); transition: .22s;
  }
  .compat .c:hover { color: var(--ink); border-color: var(--line-strong); transform: translateY(-2px); }
  .compat .c svg { width: 12px; height: 12px; fill: currentColor; opacity: .8; }

  /* hero 3D scene */
  .scene {
    position: relative; height: 520px; perspective: 1300px; perspective-origin: 50% 45%;
    --mx: 0; --my: 0;
  }
  @media (min-width: 1081px) { .scene { clip-path: inset(-60px -40px -70px -40px); } }
  .scene-inner {
    position: absolute; inset: 0; transform-style: preserve-3d;
    transform: rotateX(calc(var(--my) * -6deg)) rotateY(calc(var(--mx) * 8deg));
    transition: transform .35s cubic-bezier(.2,.7,.3,1);
  }
  .floor {
    position: absolute; left: 50%; top: 66%; width: 720px; height: 720px;
    translate: -50% 0; transform: rotateX(76deg);
    background-image: linear-gradient(rgba(229,18,46,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(229,18,46,.22) 1px, transparent 1px);
    background-size: 52px 52px;
    mask-image: radial-gradient(circle at 50% 50%, #000 5%, transparent 62%);
    -webkit-mask-image: radial-gradient(circle at 50% 50%, #000 5%, transparent 62%);
    opacity: .8;
  }
  .halo {
    position: absolute; left: 50%; top: 46%; width: 420px; height: 420px; translate: -50% -50%;
    background: radial-gradient(circle, rgba(229, 18, 46, .28), transparent 62%);
    filter: blur(18px); border-radius: 50%;
  }
  .pane {
    position: absolute; border-radius: 18px; background: var(--card-solid);
    border: 1px solid var(--line); box-shadow: var(--shadow-lg);
    transform-style: preserve-3d; will-change: transform;
  }
  .pane-main {
    width: 300px; top: 74px; right: 2%;
    padding: 16px; z-index: 4;
    transform: translateZ(60px) rotateY(-6deg) rotateX(3deg);
    animation: bob 9s ease-in-out infinite;
  }
  @keyframes bob { 0%,100% { translate: 0 0; } 50% { translate: 0 -12px; } }
  .pane-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; }
  .badge {
    font-size: 10.5px; font-weight: 700; padding: 3px 9px; border-radius: 999px;
    background: rgba(18, 185, 129, .12); color: #0a8a61; border: 1px solid rgba(18, 185, 129, .22);
    white-space: nowrap;
  }
  html[data-theme="dark"] .badge { color: #4ee2ac; }
  .badge.deal { background: rgba(255, 176, 32, .14); color: #96650a; border-color: rgba(255, 176, 32, .3); }
  html[data-theme="dark"] .badge.deal { color: #ffc95c; }
  .thumb {
    height: 132px; border-radius: 13px; margin-bottom: 12px; position: relative; overflow: hidden;
    background: radial-gradient(circle at 30% 20%, rgba(255,255,255,.9), rgba(255,255,255,0) 60%), linear-gradient(135deg, #f0eef4, #e5e2ec);
    display: grid; place-items: center;
  }
  html[data-theme="dark"] .thumb { background: radial-gradient(circle at 30% 20%, rgba(255,255,255,.08), transparent 60%), linear-gradient(135deg, #1b1b26, #14141d); }
  .thumb .hp {
    width: 84px; height: 84px; color: var(--brand);
    filter: drop-shadow(0 10px 18px rgba(229, 18, 46, .3));
    animation: hop 6s ease-in-out infinite;
  }
  @keyframes hop { 0%,100% { transform: translateY(0) rotate(-4deg); } 50% { transform: translateY(-7px) rotate(4deg); } }
  .p-name { font-size: 13.5px; font-weight: 700; margin: 0 0 2px; line-height: 1.7; }
  .p-shop { font-size: 11px; color: var(--faint); margin: 0 0 10px; }
  .price-row { display: flex; align-items: baseline; gap: 6px; justify-content: space-between; }
  .price { font-size: 21px; font-weight: 800; color: var(--brand); letter-spacing: -.01em; }
  .price small { font-size: 11px; font-weight: 500; color: var(--faint); }
  .was { font-size: 11px; color: var(--faint); text-decoration: line-through; }
  .spark { width: 82px; height: 30px; overflow: visible; }
  .spark path.line { fill: none; stroke: var(--mint); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .spark path.area { fill: url(#sparkFill); opacity: .5; }

  .pane-offers {
    width: 246px; bottom: 62px; left: 0; padding: 13px; z-index: 5;
    transform: translateZ(130px) rotateY(7deg) rotateX(-2deg);
    animation: bob 8s ease-in-out infinite reverse;
  }
  .pane-title { font-size: 11px; font-weight: 700; color: var(--faint); margin: 0 0 9px; display: flex; justify-content: space-between; align-items: center; }
  .pane-title span:last-child { font-family: var(--font-mono); font-size: 10px; color: var(--mint); }
  .offer { display: flex; align-items: center; gap: 8px; padding: 6px 0; font-size: 11.5px; border-bottom: 1px dashed var(--line); }
  .offer:last-child { border-bottom: 0; }
  .offer i {
    width: 20px; height: 20px; border-radius: 6px; flex: none;
    background: rgba(229, 18, 46, .1); color: var(--brand);
    display: grid; place-items: center; font-size: 9px; font-style: normal; font-weight: 700;
  }
  .offer .nm { flex: 1; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .offer .pr { font-family: var(--font-latin); font-weight: 600; font-size: 11px; direction: ltr; }
  .offer.best .pr { color: var(--mint); }
  .offer.best { background: rgba(18, 185, 129, .06); margin-inline: -7px; padding-inline: 7px; border-radius: 8px; }

  .pane-hist {
    width: 208px; top: 34px; left: 4%; padding: 12px; z-index: 3;
    transform: translateZ(30px) rotateY(9deg) rotateX(4deg);
    animation: bob 10s ease-in-out infinite .6s;
  }
  .hist-head { display: flex; align-items: center; justify-content: space-between; font-size: 10.5px; color: var(--faint); margin-bottom: 6px; }
  .hist-head b { color: var(--mint); font-family: var(--font-latin); }
  .hist svg { width: 100%; height: 52px; overflow: visible; }
  .hist .ln { fill: none; stroke: var(--brand); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 260; stroke-dashoffset: 260; animation: draw 2.6s ease forwards .6s; }
  .hist .ar { fill: url(#histFill); opacity: .55; }
  @keyframes draw { to { stroke-dashoffset: 0; } }

  .pane-mcp {
    top: 50%; right: -3%; padding: 9px 14px; border-radius: 13px; z-index: 6;
    display: flex; align-items: center; gap: 8px;
    font-family: var(--font-mono); font-size: 11px; color: var(--muted);
    transform: translateZ(170px) rotateY(-10deg);
    animation: bob 7s ease-in-out infinite .3s;
  }
  .pane-mcp .ok { color: var(--mint); font-weight: 600; }
  .pane-mcp .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--mint); box-shadow: 0 0 8px var(--mint); }

  .float-tag {
    position: absolute; z-index: 7; padding: 7px 13px; border-radius: 999px;
    background: var(--card-solid); border: 1px solid var(--line); box-shadow: var(--shadow);
    font-size: 11.5px; font-weight: 700; display: flex; align-items: center; gap: 6px;
    transform: translateZ(90px);
  }
  .float-tag svg { width: 13px; height: 13px; fill: var(--brand); }
  .tag-1 { bottom: 128px; right: 6%; animation: bob 11s ease-in-out infinite .9s; }
  .tag-2 { top: 120px; left: 38%; animation: bob 9s ease-in-out infinite 1.6s; color: var(--mint); }
  .tag-2 svg { fill: var(--mint); }

  /* ---------- section basics ---------- */
  section { padding: 78px 0; position: relative; }
  .sec-head { max-width: 720px; margin: 0 auto 46px; text-align: center; }
  .kicker {
    display: inline-flex; align-items: center; gap: 7px;
    font-size: 12px; font-weight: 700; color: var(--brand); letter-spacing: .02em;
    margin-bottom: 12px;
  }
  .kicker::before { content: ""; width: 18px; height: 2px; border-radius: 2px; background: var(--brand); opacity: .6; }
  h2.sec-title { font-size: clamp(25px, 3.1vw, 38px); font-weight: 800; line-height: 1.45; margin: 0 0 12px; letter-spacing: -.01em; }
  .sec-sub { font-size: 15.5px; color: var(--muted); margin: 0; line-height: 2; }
  .reveal { opacity: 0; transform: translateY(26px); transition: opacity .7s cubic-bezier(.2,.7,.3,1), transform .7s cubic-bezier(.2,.7,.3,1); }
  .reveal.in { opacity: 1; transform: none; }
  .reveal[data-d="1"] { transition-delay: .09s; }
  .reveal[data-d="2"] { transition-delay: .18s; }
  .reveal[data-d="3"] { transition-delay: .27s; }
  .reveal[data-d="4"] { transition-delay: .36s; }

  /* stats strip */
  .stats-strip { padding: 0 0 10px; }
  .stats-grid {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px;
    background: var(--line); border: 1px solid var(--line); border-radius: var(--radius);
    overflow: hidden; box-shadow: var(--shadow-sm);
  }
  .stat-item {
    background: var(--card-solid); padding: 22px 18px; text-align: center;
    position: relative; transition: background .25s;
  }
  .stat-item:hover { background: rgba(229, 18, 46, .04); }
  .stat-item .v { font-size: 27px; font-weight: 800; font-family: var(--font-latin); line-height: 1.4; letter-spacing: -.02em; }
  .stat-item .v em { font-style: normal; font-size: 15px; color: var(--faint); font-weight: 600; }
  .stat-item .k { font-size: 11.5px; color: var(--muted); margin-top: 2px; }
  .stat-item.live .v { color: var(--brand); }
  .stat-item .ok-dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--mint); vertical-align: middle; margin-inline-end: 5px; box-shadow: 0 0 0 3px rgba(18,185,129,.15); }

  /* ---------- problem cards ---------- */
  .cards-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .feature {
    padding: 26px 24px; border-radius: var(--radius);
    background: var(--card-solid); border: 1px solid var(--line);
    box-shadow: var(--shadow-sm); position: relative; overflow: hidden;
    transition: transform .3s cubic-bezier(.2,.7,.3,1), box-shadow .3s, border-color .3s;
  }
  .feature::before {
    content: ""; position: absolute; inset: 0; opacity: 0; transition: opacity .35s;
    background: radial-gradient(420px 220px at var(--px, 50%) var(--py, 0%), rgba(229, 18, 46, .1), transparent 70%);
  }
  .feature:hover { transform: translateY(-6px); box-shadow: var(--shadow); border-color: rgba(229, 18, 46, .22); }
  .feature:hover::before { opacity: 1; }
  .f-ico {
    width: 46px; height: 46px; border-radius: 14px; display: grid; place-items: center;
    background: linear-gradient(150deg, rgba(229, 18, 46, .14), rgba(229, 18, 46, .04));
    border: 1px solid rgba(229, 18, 46, .16); margin-bottom: 16px;
    transition: transform .35s cubic-bezier(.2,.7,.3,1);
  }
  .feature:hover .f-ico { transform: rotate(-6deg) scale(1.06); }
  .f-ico svg { width: 22px; height: 22px; fill: var(--brand); }
  .feature h3 { font-size: 16.5px; font-weight: 700; margin: 0 0 7px; }
  .feature p { font-size: 13.5px; color: var(--muted); margin: 0; line-height: 1.95; }
  .feature .num {
    position: absolute; top: 12px; left: 16px; font-family: var(--font-latin);
    font-size: 46px; font-weight: 800; color: var(--ink); opacity: .04; line-height: 1;
  }

  /* ---------- demo ---------- */
  .demo-shell {
    border-radius: 26px; border: 1px solid var(--line); background: var(--card-solid);
    box-shadow: var(--shadow-lg); overflow: hidden;
    display: grid; grid-template-columns: 1.15fr .85fr;
  }
  .demo-code {
    background: var(--code-bg); padding: 22px; position: relative; overflow: hidden;
    direction: ltr; order: 2;
  }
  .demo-code::before {
    content: ""; position: absolute; inset: 0;
    background: radial-gradient(500px 300px at 90% 0%, rgba(229, 18, 46, .16), transparent 70%);
    pointer-events: none;
  }
  .code-bar { display: flex; align-items: center; gap: 6px; margin-bottom: 14px; }
  .code-bar i { width: 10px; height: 10px; border-radius: 50%; background: rgba(255, 255, 255, .16); }
  .code-bar i:nth-child(1) { background: #ff5f57; }
  .code-bar i:nth-child(2) { background: #febc2e; }
  .code-bar i:nth-child(3) { background: #28c840; }
  .code-bar span {
    margin-inline-start: auto; font-family: var(--font-mono); font-size: 10.5px;
    color: rgba(255, 255, 255, .42); letter-spacing: .04em;
  }
  .code {
    margin: 0; font-family: var(--font-mono); font-size: 12px; line-height: 1.95;
    color: #d9d9e6; white-space: pre-wrap; word-break: break-word;
    direction: ltr; text-align: left; max-height: 340px; overflow: auto;
    scrollbar-width: thin;
  }
  .code .k { color: #ff8b99; }
  .code .s { color: #8ce99a; }
  .code .n { color: #ffd166; }
  .code .c { color: #6d6d85; }
  .code .b { color: #8ecbff; }
  .demo-left { padding: 26px 24px; display: flex; flex-direction: column; order: 1; }
  .demo-q {
    display: flex; gap: 10px; align-items: flex-start; margin-bottom: 14px;
  }
  .demo-q .av {
    width: 32px; height: 32px; border-radius: 50%; flex: none; display: grid; place-items: center;
    background: linear-gradient(140deg, var(--brand-2), var(--brand)); color: #fff;
    box-shadow: 0 6px 14px rgba(229, 18, 46, .3);
  }
  .demo-q .av svg { width: 16px; height: 16px; fill: #fff; }
  .demo-q .bubble {
    background: rgba(229, 18, 46, .07); border: 1px solid rgba(229, 18, 46, .14);
    border-start-end-radius: 4px; border-radius: 16px; border-start-end-radius: 4px;
    padding: 9px 14px; font-size: 13.5px; font-weight: 500;
  }
  .demo-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 20px; }
  .tab {
    font-size: 12.5px; font-weight: 600; color: var(--muted); cursor: pointer;
    background: transparent; border: 1px solid var(--line); border-radius: 999px;
    padding: 6px 14px; transition: .2s;
  }
  .tab:hover { color: var(--ink); border-color: var(--line-strong); }
  .tab[aria-selected="true"] {
    color: #fff; background: linear-gradient(135deg, var(--brand-2), var(--brand));
    border-color: transparent; box-shadow: 0 6px 16px rgba(229, 18, 46, .28);
  }
  .demo-note { font-size: 11.5px; color: var(--faint); margin-top: auto; padding-top: 16px; line-height: 1.85; }
  .demo-note b { color: var(--muted); }
  .typing::after { content: "▍"; color: var(--brand); animation: blink 1s steps(2) infinite; }
  @keyframes blink { 50% { opacity: 0; } }

  /* ---------- tools ---------- */
  .tool-filter { display: flex; flex-wrap: wrap; gap: 7px; justify-content: center; margin-bottom: 34px; }
  .tools-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
  .tool {
    border-radius: var(--radius-sm); padding: 17px 16px; background: var(--card-solid);
    border: 1px solid var(--line); box-shadow: var(--shadow-sm);
    transition: transform .28s cubic-bezier(.2,.7,.3,1), box-shadow .28s, border-color .28s;
    position: relative; overflow: hidden;
  }
  .tool::after {
    content: ""; position: absolute; inset-inline-start: 0; top: 0; bottom: 0; width: 3px;
    background: linear-gradient(var(--brand-2), var(--brand)); opacity: 0; transition: opacity .25s;
  }
  .tool:hover { transform: translateY(-4px); box-shadow: var(--shadow); border-color: rgba(229, 18, 46, .22); }
  .tool:hover::after { opacity: 1; }
  .tool .tn {
    font-family: var(--font-mono); font-size: 12px; font-weight: 600; direction: ltr;
    display: inline-block; color: var(--brand); background: rgba(229, 18, 46, .08);
    padding: 2px 8px; border-radius: 7px; margin-bottom: 9px; letter-spacing: -.01em;
  }
  .tool p { margin: 0; font-size: 12.5px; color: var(--muted); line-height: 1.85; }
  .tool-group-title {
    display: flex; align-items: center; gap: 10px; margin: 30px 0 14px;
    font-size: 13px; font-weight: 700; color: var(--faint);
  }
  .tool-group-title::after { content: ""; flex: 1; height: 1px; background: var(--line); }
  .tool-group-title:first-child { margin-top: 0; }

  /* ---------- offers showcase ---------- */
  .offers-wrap { display: grid; grid-template-columns: .95fr 1.05fr; gap: 34px; align-items: center; }
  .offers-card {
    border-radius: 24px; background: var(--card-solid); border: 1px solid var(--line);
    box-shadow: var(--shadow-lg); padding: 20px; position: relative;
    transform: perspective(1200px) rotateY(-3deg) rotateX(1.5deg);
    transition: transform .5s cubic-bezier(.2,.7,.3,1);
  }
  .offers-card:hover { transform: perspective(1200px) rotateY(0deg) rotateX(0deg); }
  .oc-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
  .oc-head h4 { margin: 0; font-size: 13.5px; font-weight: 700; }
  .oc-head .range { font-family: var(--font-latin); font-size: 11px; color: var(--faint); }
  .oc-row { margin-bottom: 11px; }
  .oc-row .top { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; margin-bottom: 5px; }
  .oc-row .top .nm { color: var(--muted); display: flex; align-items: center; gap: 6px; }
  .oc-row .top .nm i { width: 16px; height: 16px; border-radius: 5px; background: rgba(229,18,46,.1); color: var(--brand); display: grid; place-items: center; font-size: 8px; font-style: normal; font-weight: 700; }
  .oc-row .top .pr { font-family: var(--font-latin); font-weight: 700; direction: ltr; }
  .bar { height: 7px; border-radius: 999px; background: rgba(128, 128, 150, .12); overflow: hidden; }
  .bar span {
    display: block; height: 100%; border-radius: 999px;
    background: linear-gradient(90deg, var(--brand-3), var(--brand-2));
    width: 0; transition: width 1.1s cubic-bezier(.2,.7,.3,1);
  }
  .oc-row.best .top .pr { color: var(--mint); }
  .oc-row.best .bar span { background: linear-gradient(90deg, #0a8a61, #34d8a4); }
  .oc-foot { display: flex; align-items: center; gap: 8px; margin-top: 16px; padding-top: 14px; border-top: 1px dashed var(--line); font-size: 11.5px; color: var(--faint); }
  .oc-foot svg { width: 14px; height: 14px; fill: var(--mint); flex: none; }
  .offers-copy h3 { font-size: clamp(22px, 2.6vw, 30px); font-weight: 800; line-height: 1.5; margin: 0 0 14px; }
  .offers-copy p { font-size: 14.5px; color: var(--muted); margin: 0 0 18px; line-height: 2.05; }
  .check-list { list-style: none; padding: 0; margin: 0; display: grid; gap: 11px; }
  .check-list li { display: flex; gap: 10px; align-items: flex-start; font-size: 13.5px; color: var(--muted); }
  .check-list li svg { width: 18px; height: 18px; flex: none; margin-top: 5px; fill: var(--brand); opacity: .85; }
  .check-list li b { color: var(--ink); font-weight: 700; }

  /* ---------- connect ---------- */
  .connect-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-bottom: 34px; }
  .step {
    padding: 22px 20px; border-radius: var(--radius); background: var(--card-solid);
    border: 1px solid var(--line); box-shadow: var(--shadow-sm); position: relative;
  }
  .step .sn {
    width: 30px; height: 30px; border-radius: 10px; display: grid; place-items: center;
    font-family: var(--font-latin); font-size: 13px; font-weight: 800;
    color: #fff; background: linear-gradient(140deg, var(--brand-2), var(--brand));
    box-shadow: 0 6px 14px rgba(229, 18, 46, .3); margin-bottom: 13px;
  }
  .step h4 { margin: 0 0 5px; font-size: 14.5px; font-weight: 700; }
  .step p { margin: 0; font-size: 12.5px; color: var(--muted); line-height: 1.9; }
  .endpoint-pill {
    display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
    padding: 12px 14px; border-radius: 15px; background: var(--code-bg);
    border: 1px solid rgba(255, 255, 255, .08); margin-bottom: 16px;
  }
  .endpoint-pill .lab { font-size: 10.5px; color: rgba(255, 255, 255, .45); font-weight: 600; letter-spacing: .06em; text-transform: uppercase; }
  .endpoint-pill code { font-family: var(--font-mono); font-size: 12.5px; color: #fff; direction: ltr; overflow: auto; white-space: nowrap; flex: 1; min-width: 180px; }
  .endpoint-pill .ret { font-size: 10.5px; color: #8ce99a; font-family: var(--font-mono); }
  .copy-btn {
    font-size: 11.5px; font-weight: 600; color: #fff; cursor: pointer;
    background: rgba(255, 255, 255, .1); border: 1px solid rgba(255, 255, 255, .16);
    border-radius: 9px; padding: 5px 12px; transition: .2s; white-space: nowrap;
  }
  .copy-btn:hover { background: rgba(255, 255, 255, .18); }
  .copy-btn.ok { background: rgba(18, 185, 129, .22); border-color: rgba(18, 185, 129, .4); color: #8ce99a; }
  .code-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .secure-note {
    display: flex; gap: 10px; align-items: flex-start; margin-top: 18px;
    padding: 16px 18px; border-radius: 16px; border: 1px solid var(--line);
    background: var(--card-solid); box-shadow: var(--shadow-sm);
    font-size: 12.5px; color: var(--muted); line-height: 1.95;
  }
  .secure-note svg { width: 20px; height: 20px; fill: var(--brand); flex: none; margin-top: 4px; }
  .secure-note b { color: var(--ink); }
  .code-card {
    background: var(--code-bg); border-radius: 20px; border: 1px solid rgba(255, 255, 255, .07);
    box-shadow: var(--shadow-lg); overflow: hidden;
  }
  .code-head {
    display: flex; align-items: center; gap: 8px; padding: 11px 16px;
    border-bottom: 1px solid rgba(255, 255, 255, .07); background: rgba(255, 255, 255, .02);
  }
  .code-head .fname { font-family: var(--font-mono); font-size: 11px; color: rgba(255, 255, 255, .55); direction: ltr; }
  .code-head .copy-btn { margin-inline-start: auto; }
  .code-body { padding: 16px; overflow: auto; }

  /* ---------- chart ---------- */
  .chart-card { margin-top: 34px; }
  .chart-card {
    border-radius: 24px; border: 1px solid var(--line); background: var(--card-solid);
    box-shadow: var(--shadow); padding: 22px;
  }
  .chart-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 8px; }
  .chart-top h4 { margin: 0; font-size: 14px; font-weight: 700; }
  .chart-top p { margin: 2px 0 0; font-size: 11.5px; color: var(--faint); }
  .chart-legend { display: flex; gap: 14px; font-size: 11px; color: var(--muted); }
  .chart-legend span { display: inline-flex; align-items: center; gap: 5px; }
  .chart-legend i { width: 8px; height: 8px; border-radius: 50%; display: block; }
  .chart-svg { width: 100%; height: 220px; overflow: visible; }
  .chart-svg .gl { stroke: var(--line); stroke-width: 1; }
  .chart-svg .band { fill: rgba(229, 18, 46, .07); }
  .chart-svg .cl {
    fill: none; stroke: url(#chartGrad); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round;
    stroke-dasharray: 1400; stroke-dashoffset: 1400;
  }
  .chart-card.in .chart-svg .cl { animation: draw 2s cubic-bezier(.2,.7,.3,1) forwards; }
  .chart-svg .ca { fill: url(#chartArea); opacity: 0; transition: opacity 1s ease .9s; }
  .chart-card.in .chart-svg .ca { opacity: 1; }
  .chart-svg .pt { fill: var(--card-solid); stroke: var(--brand); stroke-width: 2.5; opacity: 0; }
  .chart-card.in .chart-svg .pt { animation: pop .4s cubic-bezier(.2,1.5,.4,1) forwards; }
  .chart-svg text { font-family: var(--font-mono); font-size: 9px; fill: var(--faint); letter-spacing: .02em; }
  .chart-svg .drop { stroke: var(--brand); stroke-width: 1; stroke-dasharray: 4 5; opacity: 0; transition: opacity .6s ease 1.4s; }
  .chart-card.in .chart-svg .drop { opacity: .45; }
  .chart-svg .pt-last { fill: var(--brand); stroke: var(--card-solid); stroke-width: 2.5; filter: drop-shadow(0 0 8px rgba(229,18,46,.65)); }
  .chart-svg .pt-last { animation: beat 2.4s ease-in-out infinite 1.6s; }
  @keyframes beat { 0%,100% { r: 5.5; } 50% { r: 7; } }
  @keyframes pop { to { opacity: 1; } }

  .cta-section { padding-top: 20px; }

  /* ---------- trust ---------- */
  .trust-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
  .trust {
    display: flex; gap: 14px; padding: 20px; border-radius: var(--radius-sm);
    background: var(--card-solid); border: 1px solid var(--line); box-shadow: var(--shadow-sm);
    transition: border-color .25s, transform .25s;
  }
  .trust:hover { border-color: rgba(229, 18, 46, .22); transform: translateY(-3px); }
  .trust .ti {
    width: 38px; height: 38px; border-radius: 12px; flex: none; display: grid; place-items: center;
    background: rgba(229, 18, 46, .09); color: var(--brand);
  }
  .trust .ti svg { width: 18px; height: 18px; fill: currentColor; }
  .trust h4 { margin: 0 0 4px; font-size: 14px; font-weight: 700; }
  .trust p { margin: 0; font-size: 12.5px; color: var(--muted); line-height: 1.9; }

  /* ---------- faq ---------- */
  .faq { max-width: 820px; margin: 0 auto; display: grid; gap: 10px; }
  .faq details {
    border-radius: var(--radius-sm); background: var(--card-solid);
    border: 1px solid var(--line); box-shadow: var(--shadow-sm); overflow: hidden;
    transition: border-color .25s, box-shadow .25s;
  }
  .faq details[open] { border-color: rgba(229, 18, 46, .24); box-shadow: var(--shadow); }
  .faq summary {
    cursor: pointer; padding: 16px 18px; font-size: 14px; font-weight: 600;
    list-style: none; display: flex; align-items: center; gap: 12px;
  }
  .faq summary::-webkit-details-marker { display: none; }
  .faq summary .q {
    width: 22px; height: 22px; border-radius: 7px; flex: none; display: grid; place-items: center;
    background: rgba(229, 18, 46, .1); color: var(--brand); font-size: 11px; font-weight: 800;
    font-family: var(--font-latin);
  }
  .faq summary .ar { margin-inline-start: auto; transition: transform .25s; color: var(--faint); }
  .faq summary .ar svg { width: 14px; height: 14px; fill: currentColor; }
  .faq details[open] summary .ar { transform: rotate(180deg); }
  .faq .a { padding: 0 18px 17px 52px; font-size: 13px; color: var(--muted); line-height: 2.05; }
  .faq .a code { font-family: var(--font-mono); font-size: 11.5px; background: rgba(128,128,150,.12); padding: 1px 6px; border-radius: 6px; direction: ltr; display: inline-block; }
  html[dir="rtl"] .faq .a { padding: 0 52px 17px 18px; }

  /* ---------- cta band ---------- */
  .cta-band {
    position: relative; overflow: hidden; border-radius: 30px; padding: 54px 34px; text-align: center;
    background: linear-gradient(135deg, #1a0a12, #2a0a15 45%, #12050a);
    border: 1px solid rgba(255, 77, 99, .22);
    box-shadow: 0 30px 80px rgba(229, 18, 46, .25);
    color: #fff;
  }
  .cta-band::before {
    content: ""; position: absolute; inset: 0;
    background:
      radial-gradient(520px 260px at 20% 0%, rgba(255, 77, 99, .32), transparent 65%),
      radial-gradient(460px 300px at 85% 110%, rgba(255, 176, 32, .18), transparent 62%);
  }
  .cta-band::after {
    content: ""; position: absolute; inset: 0;
    background-image: linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px);
    background-size: 46px 46px;
    mask-image: radial-gradient(circle at 50% 50%, #000, transparent 72%);
    -webkit-mask-image: radial-gradient(circle at 50% 50%, #000, transparent 72%);
  }
  .cta-band > * { position: relative; z-index: 1; }
  .cta-band h2 { font-size: clamp(24px, 3vw, 34px); font-weight: 800; margin: 0 0 12px; line-height: 1.5; }
  .cta-band p { font-size: 14.5px; color: rgba(255, 255, 255, .72); margin: 0 auto 26px; max-width: 56ch; line-height: 2; }
  .cta-band .btn-ghost { background: rgba(255, 255, 255, .1); color: #fff; border-color: rgba(255, 255, 255, .22); backdrop-filter: blur(8px); }
  .cta-band .btn-ghost:hover { background: rgba(255, 255, 255, .18); }
  .cta-band .btn-primary { box-shadow: 0 12px 30px rgba(229, 18, 46, .5), inset 0 1px 0 rgba(255,255,255,.3); }
  .cta-band .fine { font-size: 11.5px; color: rgba(255, 255, 255, .42); margin-top: 20px; }

  /* ---------- footer ---------- */
  footer { padding: 54px 0 34px; border-top: 1px solid var(--line); margin-top: 40px; background: color-mix(in srgb, var(--bg-2) 60%, transparent); }
  .foot-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 28px; }
  .foot-brand p { font-size: 12.5px; color: var(--muted); margin: 12px 0 0; max-width: 34ch; line-height: 2; }
  .foot-col h5 { font-size: 12px; font-weight: 700; color: var(--faint); margin: 0 0 12px; letter-spacing: .02em; }
  .foot-col a { display: block; font-size: 12.5px; color: var(--muted); padding: 3px 0; transition: color .2s; }
  .foot-col a:hover { color: var(--brand); }
  .foot-bottom {
    display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between;
    margin-top: 34px; padding-top: 20px; border-top: 1px solid var(--line);
    font-size: 11.5px; color: var(--faint);
  }
  .foot-bottom .links { display: flex; gap: 16px; flex-wrap: wrap; }
  .foot-bottom a:hover { color: var(--brand); }
  .ver-pill { font-family: var(--font-mono); font-size: 10.5px; border: 1px solid var(--line); border-radius: 999px; padding: 1px 9px; direction: ltr; }

  /* ---------- to top ---------- */
  #toTop {
    position: fixed; bottom: 22px; left: 22px; z-index: 40;
    width: 42px; height: 42px; border-radius: 50%; cursor: pointer;
    background: var(--card-solid); border: 1px solid var(--line-strong); color: var(--ink);
    box-shadow: var(--shadow); display: grid; place-items: center;
    opacity: 0; pointer-events: none; transform: translateY(10px); transition: .3s;
  }
  #toTop.show { opacity: 1; pointer-events: auto; transform: none; }
  #toTop:hover { color: var(--brand); border-color: rgba(229, 18, 46, .3); }
  #toTop svg { width: 18px; height: 18px; fill: currentColor; }

  /* ---------- responsive ---------- */
  @media (max-width: 1080px) {
    .nav-actions { margin-inline-start: auto; }
    .hero-grid { grid-template-columns: 1fr; gap: 24px; }
    .scene { height: 460px; max-width: 560px; margin-inline: auto; }
    .tools-grid { grid-template-columns: repeat(3, 1fr); }
    .foot-grid { grid-template-columns: 1fr 1fr; }
    .nav-links { display: none; }
    .demo-shell { grid-template-columns: 1fr; }
    .demo-code { order: 1; }
    .demo-left { order: 2; }
    .offers-wrap { grid-template-columns: 1fr; gap: 26px; }
    .offers-card { transform: none; }
  }
  @media (max-width: 820px) {
    section { padding: 58px 0; }
    .hero { padding: 36px 0 20px; }
    .cards-3, .connect-grid, .code-grid { grid-template-columns: 1fr; }
    .trust-grid { grid-template-columns: 1fr; }
    .tools-grid { grid-template-columns: repeat(2, 1fr); }
    .stats-grid { grid-template-columns: repeat(2, 1fr); }
    .brand span { display: none; }
    .gh-btn span:not(.pill) { display: none; }
    .gh-btn { padding: 0 11px; }
    .nav { padding-inline: 10px; }
    .pane-main { right: 0; width: 270px; }
    .pane-offers { width: 220px; }
    .pane-mcp { display: none; }
    .pane-hist { left: -2%; }
    .chart-svg { height: 180px; }
    .code-grid { gap: 14px; }
  }
  @media (max-width: 560px) {
    .wrap { padding-inline: 16px; }
    .scene { height: 430px; }
    .pane-main { top: 96px; right: 50%; translate: 50% 0; width: 262px; }
    .pane-offers { bottom: 20px; left: 50%; translate: -50% 0; width: 240px; }
    .pane-hist { top: 14px; left: 50%; translate: -50% 0; width: 190px; opacity: .85; }
    .tag-1, .tag-2 { display: none; }
    .tools-grid { grid-template-columns: 1fr; }
    .cta-band { padding: 40px 20px; border-radius: 24px; }
    .foot-grid { grid-template-columns: 1fr; gap: 22px; }
    .btn { height: 47px; padding: 0 20px; font-size: 13.5px; }
    .faq .a, html[dir="rtl"] .faq .a { padding: 0 18px 16px 18px; }
    h1.hero-title { font-size: 31px; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; scroll-behavior: auto !important; }
    .reveal { opacity: 1 !important; transform: none !important; }
    .hist .ln, .chart-svg .cl { stroke-dashoffset: 0 !important; }
    .chart-svg .pt, .chart-svg .ca { opacity: 1 !important; }
  }
</style>
</head>
<body>
<div id="prog"></div>
<div class="aurora" aria-hidden="true"><i class="a1"></i><i class="a2"></i><i class="a3"></i></div>
<div class="page-grid" aria-hidden="true"></div>

<svg width="0" height="0" aria-hidden="true" style="position:absolute">
  <symbol id="i-headphones" viewBox="0 0 24 24"><path d="M12 2a9 9 0 0 0-9 9v6a3 3 0 0 0 3 3h1a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1H5v-1a7 7 0 0 1 14 0v1h-2a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1a3 3 0 0 0 3-3v-6a9 9 0 0 0-9-9Z"/></symbol>
</svg>

<div class="nav-shell">
  <div class="wrap">
    <nav class="nav" id="nav" aria-label="ناوبری اصلی">
      <a class="brand" href="#" aria-label="Torob MCP — خانه">
        <span class="mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M5 8h14M12 8v11" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
        </span>
        <b>Torob</b>
        <span>MCP</span>
      </a>
      <div class="nav-links">
        <a href="#why">چرا؟</a>
        <a href="#demo">دموی زنده</a>
        <a href="#tools">۱۶ ابزار</a>
        <a href="#compare">مقایسهٔ قیمت</a>
        <a href="#start">راه‌اندازی</a>
        <a href="#faq">پرسش‌ها</a>
      </div>
      <div class="nav-actions">
        <button class="icon-btn" id="themeB" type="button" aria-label="تغییر تم روشن و تیره" title="تغییر تم">
          <svg id="themeI" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        </button>
        <a class="gh-btn" href="https://github.com/mmdju/torob-mcp" target="_blank" rel="noopener" aria-label="گیت‌هاب پروژه">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
          <span>گیت‌هاب</span>
          <span class="pill" id="stars" aria-label="تعداد ستاره‌ها">…</span>
        </a>
      </div>
    </nav>
  </div>
</div>

<main>
  <!-- ================= HERO ================= -->
  <section class="hero" id="top">
    <div class="wrap">
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="eyebrow"><span class="live" aria-hidden="true"></span> سرویس آنلاین · بدون کلید API</span>
          <h1 class="hero-title">قیمت واقعی،<br><span class="grad">در دستیار هوشمند شما.</span></h1>
          <p class="hero-sub">
            <b>Torob MCP</b> پلی است بین ترب و هر کلاینتی که MCP می‌فهمد — Cline، Cursor، Claude Desktop.
            کافی است بپرسید: «ارزان‌ترین آیفون ۱۳ کجاست؟» و پاسخ می‌رسد: قیمت به تومان، همهٔ فروشنده‌ها،
            تاریخچهٔ قیمت و راهنمای خرید. <b>فقط خواندنی، بدون لاگین.</b>
          </p>
          <div class="cta-row">
            <a class="btn btn-primary" href="#start">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"/></svg>
              در ۳۰ ثانیه وصل شو
            </a>
            <a class="btn btn-ghost" href="#demo">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
              دیدن دموی زنده
            </a>
          </div>
          <div class="hero-meta">
            <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.6 8 11 4.6-1.4 8-6 8-11V5l-8-3Zm-1 14-4-4 1.4-1.4L11 13.2l5.6-5.6L18 9l-7 7Z"/></svg> خواندنی و امن</span>
            <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"/></svg> <b>۱۶</b> ابزار</span>
            <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg> <b id="stars2">۰</b> ستاره در گیت‌هاب</span>
            <span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z"/></svg> MIT</span>
          </div>
          <div class="compat">
            <span class="lbl">کار می‌کند با</span>
            <span class="c"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 2 7l10 5 10-5-10-5Zm0 9L2 16l10 5 10-5-10-5Z"/></svg>Cline</span>
            <span class="c"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v18H3V3Zm4 4v10h4V7H7Zm6 0v10h4V7h-4Z"/></svg>Cursor</span>
            <span class="c"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4 1.9 4.1 4.1.6-3 2.9.7 4.4L12 16l-3.7 2 .7-4.4-3-2.9 4.1-.6L12 6Z"/></svg>Claude Desktop</span>
            <span class="c"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z"/></svg>Windsurf</span>
          </div>
        </div>

        <div class="scene" id="scene" aria-hidden="true">
          <div class="scene-inner">
            <div class="floor"></div>
            <div class="halo"></div>

            <div class="pane pane-hist">
              <div class="hist-head"><span>تاریخچهٔ قیمت</span><b>−۱۲٪</b></div>
              <div class="hist">
                <svg viewBox="0 0 180 52" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="histFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#e5122e" stop-opacity=".38"/>
                      <stop offset="100%" stop-color="#e5122e" stop-opacity="0"/>
                    </linearGradient>
                  </defs>
                  <path class="ar" d="M0 16 L20 20 L40 13 L60 24 L80 19 L100 30 L120 25 L140 35 L160 30 L180 40 L180 52 L0 52 Z"/>
                  <path class="ln" d="M0 16 L20 20 L40 13 L60 24 L80 19 L100 30 L120 25 L140 35 L160 30 L180 40"/>
                </svg>
              </div>
            </div>

            <div class="pane pane-main">
              <div class="pane-head">
                <span class="badge">موجود · ارسال امروز</span>
                <span class="badge deal">۱۲٪ ارزان‌تر</span>
              </div>
              <div class="thumb"><svg class="hp"><use href="#i-headphones"/></svg></div>
              <p class="p-name">هدفون بی‌سیم مدل P47</p>
              <p class="p-shop">فروشگاه لوازم دیجیتال · تهران</p>
              <div class="price-row">
                <div>
                  <div class="price">۲۳۸٬۹۷۰ <small>تومان</small></div>
                  <div class="was">۲۷۱٬۵۰۰ تومان</div>
                </div>
                <svg class="spark" viewBox="0 0 82 30">
                  <defs>
                    <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#12b981" stop-opacity=".35"/>
                      <stop offset="100%" stop-color="#12b981" stop-opacity="0"/>
                    </linearGradient>
                  </defs>
                  <path class="area" d="M2 8 L14 14 L26 10 L38 18 L50 15 L62 21 L74 24 L74 30 L2 30 Z"/>
                  <path class="line" d="M2 8 L14 14 L26 10 L38 18 L50 15 L62 21 L74 24"/>
                </svg>
              </div>
            </div>

            <div class="pane pane-offers">
              <p class="pane-title"><span>همهٔ فروشنده‌ها</span><span>۷ فروشگاه</span></p>
              <div class="offer best"><i>۱</i><span class="nm">دیجی‌کالا</span><span class="pr">۲۳۸٬۹۷۰</span></div>
              <div class="offer"><i>۲</i><span class="nm">تکنولایف</span><span class="pr">۲۴۵٬۰۰۰</span></div>
              <div class="offer"><i>۳</i><span class="nm">پخش صوت</span><span class="pr">۲۵۹٬۹۰۰</span></div>
              <div class="offer"><i>۴</i><span class="nm">فروشگاه حضوری</span><span class="pr">۲۷۱٬۵۰۰</span></div>
            </div>

            <div class="pane pane-mcp"><span class="dot"></span><span>POST /mcp</span><span class="ok">200 · 4.2KB</span></div>

            <div class="float-tag tag-1"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z"/></svg> بدون کلید API</div>
            <div class="float-tag tag-2"><svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2Z"/></svg> پاسخ در کیلوبایت</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ================= STATS ================= -->
  <div class="stats-strip">
    <div class="wrap">
      <div class="stats-grid reveal">
        <div class="stat-item live"><div class="v"><span class="ok-dot"></span><span id="stVersion">…</span></div><div class="k">نسخهٔ سرویس (زنده)</div></div>
        <div class="stat-item"><div class="v"><span data-count="16">۱۶</span></div><div class="k">ابزار خواندنی</div></div>
        <div class="stat-item"><div class="v"><span id="stStars">…</span></div><div class="k">ستاره در گیت‌هاب</div></div>
        <div class="stat-item"><div class="v"><span id="stForks">…</span></div><div class="k">فورک</div></div>
      </div>
    </div>
  </div>

  <!-- ================= WHY ================= -->
  <section id="why">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">چرا این پروژه؟</span>
        <h2 class="sec-title">صفحهٔ جست‌وجوی ترب ۷۰ کیلوبایت است.<br>ما فقط چیزی را می‌فرستیم که به کارتان می‌آید.</h2>
        <p class="sec-sub">هر ابزار به‌جای ریختن JSON خام در context دستیار، یک رکورد فشرده برمی‌گرداند: قیمت به تومان، موجودی، فروشنده و لینک — همه‌چیز آماده برای تصمیم گرفتن.</p>
      </div>
      <div class="cards-3">
        <article class="feature reveal" data-d="1">
          <span class="num">۰۱</span>
          <div class="f-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"/></svg></div>
          <h3>سبک و سریع</h3>
          <p>پاسخ‌ها در حد کیلوبایت، نه صدها کیلوبایت. context دستیار شما سالم می‌ماند و پاسخ سریع‌تر می‌رسد.</p>
        </article>
        <article class="feature reveal" data-d="2">
          <span class="num">۰۲</span>
          <div class="f-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.6 8 11 4.6-1.4 8-6 8-11V5l-8-3Zm-1 14-4-4 1.4-1.4L11 13.2l5.6-5.6L18 9l-7 7Z"/></svg></div>
          <h3>خواندنی، بدون کلید</h3>
          <p>هیچ ابزاری نمی‌تواند سفارش بدهد، پیام بفرستد یا چیزی را تغییر دهد. نه کلید API می‌خواهد، نه ثبت‌نام.</p>
        </article>
        <article class="feature reveal" data-d="3">
          <span class="num">۰۳</span>
          <div class="f-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z"/></svg></div>
          <h3>همه‌جا یکسان</h3>
          <p>ورکر کلادفلر، اجرای محلی و بستهٔ MCPB همه یک هستهٔ کد را اجرا می‌کنند؛ هیچ نسخه‌ای از دیگری عقب نمی‌ماند.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- ================= DEMO ================= -->
  <section id="demo">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">دموی زنده</span>
        <h2 class="sec-title">یک سؤال بپرس، پاسخ واقعی بگیر.</h2>
        <p class="sec-sub">این دقیقاً همان چیزی است که دستیار شما از سرویس دریافت می‌کند: یک درخواست JSON-RPC و پاسخی کوتاه و خوانا.</p>
      </div>
      <div class="demo-shell reveal">
        <div class="demo-left">
          <div class="demo-q">
            <span class="av" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a2 2 0 0 1 2 2v1.1a8 8 0 0 1 5.9 5.9H21a2 2 0 0 1 0 4h-1.1A8 8 0 0 1 14 20.9V22a2 2 0 0 1-4 0v-1.1A8 8 0 0 1 4.1 15H3a2 2 0 0 1 0-4h1.1A8 8 0 0 1 10 5.1V4a2 2 0 0 1 2-2Z"/></svg></span>
            <div class="bubble" id="demoQ">ارزون‌ترین آیفون ۱۳ کجاست؟</div>
          </div>
          <div class="demo-tabs" role="tablist" aria-label="نمونه‌ها">
            <button class="tab" role="tab" aria-selected="true" data-i="0">جست‌وجو</button>
            <button class="tab" role="tab" aria-selected="false" data-i="1">تاریخچهٔ قیمت</button>
            <button class="tab" role="tab" aria-selected="false" data-i="2">مقایسه</button>
            <button class="tab" role="tab" aria-selected="false" data-i="3">بهترین ارزش</button>
          </div>
          <p class="demo-note">
            <b>همین حالا امتحان کنید:</b> با یک <code class="mono">curl</code> واقعی هم می‌شود — بدون هیچ کلاینتی.
            نقطهٔ پایانی: <code class="mono">/mcp</code> روی دامنهٔ سرویس.
          </p>
        </div>
        <div class="demo-code">
          <div class="code-bar"><i></i><i></i><i></i><span>request / response</span></div>
          <pre class="code" id="demoCode"></pre>
        </div>
      </div>
    </div>
  </section>

  <!-- ================= TOOLS ================= -->
  <section id="tools">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">ابزارها</span>
        <h2 class="sec-title">۱۶ ابزار، هر کدام برای یک سؤال.</h2>
        <p class="sec-sub">از پیدا کردن محصول تا فهمیدن این‌که «حالا وقت خرید است یا نه؟». همهٔ ابزارها <span class="mono">readOnlyHint</span> دارند.</p>
      </div>
      <div class="tools-grid">
        <div class="tool reveal"><span class="tn">torob_suggest</span><p>عبارت مبهم شما را به پیشنهادهای جست‌وجوی خود ترب تبدیل می‌کند.</p></div>
        <div class="tool reveal"><span class="tn">search_products</span><p>جست‌وجو با فیلتر، مرتب‌سازی، صفحه‌بندی و بازهٔ قیمت.</p></div>
        <div class="tool reveal"><span class="tn">search_by_image</span><p>«این چیست؟» — پیدا کردن محصول با لینک تصویر، بدون آپلود.</p></div>
        <div class="tool reveal"><span class="tn">browse_categories</span><p>گشتن در درخت دسته‌بندی ترب همراه با تعداد محصول هر دسته.</p></div>
        <div class="tool reveal"><span class="tn">product_details</span><p>یک محصول و همهٔ فروشنده‌هایش، آنلاین و حضوری، با جدول مشخصات.</p></div>
        <div class="tool reveal"><span class="tn">product_guide</span><p>«بخرم یا نه؟» — نوشتهٔ خود ترب دربارهٔ یک مدل، با نقاط قوت و ضعف.</p></div>
        <div class="tool reveal"><span class="tn">price_history</span><p>نمودار قیمت ماه‌به‌ماه و این‌که آخرین بار کِی تغییر کرده.</p></div>
        <div class="tool reveal"><span class="tn">similar_products</span><p>«آن یکی گران است، چه چیز دیگری هست؟»</p></div>
        <div class="tool reveal"><span class="tn">compare_products</span><p>فقط تفاوت‌های واقعی، به‌همراه اختلاف قیمت.</p></div>
        <div class="tool reveal"><span class="tn">find_best_value</span><p>«بهترین X زیر Y تومان» — رتبه‌بندی بر اساس بودجهٔ شما.</p></div>
        <div class="tool reveal"><span class="tn">shop_profile</span><p>«این فروشنده خوب است؟» — امتیاز، نشان ترب و شرایط ارسال.</p></div>
        <div class="tool reveal"><span class="tn">find_shops</span><p>پیدا کردن فروشگاه بر اساس نام یا شهر.</p></div>
        <div class="tool reveal"><span class="tn">torob_trends</span><p>همین لحظه مردم چه چیزی جست‌وجو می‌کنند.</p></div>
        <div class="tool reveal"><span class="tn">special_offers</span><p>پیشنهادهای ویژهٔ امروز، جدا از لیست فروشنده‌ها.</p></div>
        <div class="tool reveal"><span class="tn">list_locations</span><p>شناسهٔ استان و شهر، برای فیلتر کردن نتایج.</p></div>
        <div class="tool reveal"><span class="tn">compare_shopping_list</span><p>سبد خرید را بساز و گران‌ترین/ارزان‌ترین فروشگاه را ببین.</p></div>
      </div>
    </div>
  </section>

  <!-- ================= COMPARE / OFFERS ================= -->
  <section id="compare">
    <div class="wrap">
      <div class="offers-wrap">
        <div class="offers-card reveal" id="offersCard">
          <div class="oc-head">
            <h4>همهٔ فروشنده‌ها برای «هدفون بی‌سیم مدل P47»</h4>
            <span class="range mono">238,970 → 271,500</span>
          </div>
          <div class="oc-row best"><div class="top"><span class="nm"><i>۱</i>دیجی‌کالا</span><span class="pr">۲۳۸٬۹۷۰</span></div><div class="bar"><span data-w="100"></span></div></div>
          <div class="oc-row"><div class="top"><span class="nm"><i>۲</i>تکنولایف</span><span class="pr">۲۴۵٬۰۰۰</span></div><div class="bar"><span data-w="86"></span></div></div>
          <div class="oc-row"><div class="top"><span class="nm"><i>۳</i>پخش صوت</span><span class="pr">۲۵۹٬۹۰۰</span></div><div class="bar"><span data-w="66"></span></div></div>
          <div class="oc-row"><div class="top"><span class="nm"><i>۴</i>فروشگاه حضوری · تهران</span><span class="pr">۲۷۱٬۵۰۰</span></div><div class="bar"><span data-w="52"></span></div></div>
          <div class="oc-foot">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2Z"/></svg>
            اختلاف ۳۲٬۵۳۰ تومان — به اندازهٔ یک پاوربانک.
          </div>
        </div>
        <div class="offers-copy reveal" data-d="1">
          <span class="kicker">چرا مقایسه؟</span>
          <h3>یک کارت جست‌وجو فقط یک قیمت دارد. اختلاف قیمت، همان دلیلی است که ترب وجود دارد.</h3>
          <p>ابزار <span class="mono">product_details</span> همهٔ فروشنده‌ها را با موجودی، امتیاز فروشگاه و شرایط ارسال برمی‌گرداند؛ حتی فروشگاه‌های حضوری و قدمت قیمت روی قفسه.</p>
          <ul class="check-list">
            <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z"/></svg><div><b>قیمت نامعتبر را می‌گوید.</b> اگر ترب قیمتی را قابل‌اعتماد نداند، همان هشدار را می‌رساند.</div></li>
            <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z"/></svg><div><b>«ناموجود» را صفر نشان نمی‌دهد.</b> قیمت خالی یعنی ناموجود، هرگز صفر.</div></li>
            <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z"/></svg><div><b>سابقهٔ قیمت را چک می‌کند.</b> ارزان‌ترین پیشنهاد امروز را با نمودار خود ترب مقایسه کنید.</div></li>
            <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z"/></svg><div><b>لینک محصول را نگه می‌دارد.</b> قبل از خرید، خودتان روی torob.com تأیید کنید.</div></li>
          </ul>
        </div>
      </div>

      <div class="chart-card reveal" id="chartCard">
        <div class="chart-top">
          <div>
            <h4>تاریخچهٔ قیمت — نمونهٔ ۱۲ ماهه</h4>
            <p>برچسب ماه‌ها همان برچسب‌های ترب است؛ روند را نقل کنید، از خودتان نسازید.</p>
          </div>
          <div class="chart-legend">
            <span><i style="background:#e5122e"></i> ارزان‌ترین پیشنهاد</span>
            <span><i style="background:#12b981"></i> کف قیمت</span>
          </div>
        </div>
        <svg class="chart-svg" viewBox="0 0 720 240" preserveAspectRatio="none" role="img" aria-label="نمودار تاریخچهٔ قیمت">
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#9e0d20"/>
              <stop offset="55%" stop-color="#e5122e"/>
              <stop offset="100%" stop-color="#ff4d63"/>
            </linearGradient>
            <linearGradient id="chartArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#e5122e" stop-opacity=".22"/>
              <stop offset="100%" stop-color="#e5122e" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <line class="gl" x1="0" y1="30" x2="720" y2="30"/>
          <line class="gl" x1="0" y1="70" x2="720" y2="70" stroke-dasharray="3 5"/>
          <line class="gl" x1="0" y1="110" x2="720" y2="110"/>
          <line class="gl" x1="0" y1="150" x2="720" y2="150" stroke-dasharray="3 5"/>
          <path class="ca" d="M0 66 L65 82 L130 58 L196 96 L262 84 L327 112 L393 98 L458 128 L524 118 L589 142 L655 134 L720 150 L720 170 L0 170 Z"/>
          <path class="cl" d="M0 66 L65 82 L130 58 L196 96 L262 84 L327 112 L393 98 L458 128 L524 118 L589 142 L655 134 L720 150"/>
          <line class="drop" x1="130" y1="58" x2="130" y2="170"/>
          <circle class="pt" cx="130" cy="58" r="4.5" style="animation-delay:.5s"/>
          <circle class="pt" cx="327" cy="112" r="4.5" style="animation-delay:.9s"/>
          <circle class="pt" cx="589" cy="142" r="4.5" style="animation-delay:1.3s"/>
          <circle class="pt pt-last" cx="720" cy="150" r="5.5" style="animation-delay:1.7s"/>
          <text x="712" y="46" text-anchor="end" opacity=".75">۲۸ م</text>
          <text x="712" y="126" text-anchor="end" opacity=".75">۲۴ م</text>
          <text x="16" y="196" text-anchor="middle">فروردین</text>
          <text x="196" y="196" text-anchor="middle">تیر</text>
          <text x="393" y="196" text-anchor="middle">مهر</text>
          <text x="600" y="196" text-anchor="middle">دی</text>
        </svg>
      </div>
    </div>
  </section>

  <!-- ================= START ================= -->
  <section id="start">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">راه‌اندازی</span>
        <h2 class="sec-title">سه گام تا اولین جست‌وجو.</h2>
        <p class="sec-sub">یک URL، یک فایل تنظیمات، تمام. نه حسابی، نه کلیدی، نه دیتابیسی.</p>
      </div>
      <div class="connect-grid">
        <div class="step reveal"><span class="sn">1</span><h4>کلاینت را باز کن</h4><p>Cline، Cursor یا Claude Desktop — هر کلاینتی که MCP را می‌فهمد.</p></div>
        <div class="step reveal" data-d="1"><span class="sn">2</span><h4>این قطعه را بگذار</h4><p>در فایل <span class="mono">mcp.json</span> سرور را با همان یک URL معرفی کن.</p></div>
        <div class="step reveal" data-d="2"><span class="sn">3</span><h4>سؤال بپرس</h4><p>«هدفون زیر ۱۰ میلیون» یا «چی تخفیف خورده؟» — بقیه‌اش با دستیار.</p></div>
      </div>

      <div class="reveal">
        <div class="endpoint-pill">
          <span class="lab">endpoint</span>
          <code id="epText">https://torob-mcp.mmdju3.workers.dev/mcp</code>
          <span class="ret">POST · stateless</span>
          <button class="copy-btn" id="epCopy" type="button">کپی</button>
        </div>
      </div>

      <div class="code-grid">
        <div class="code-card reveal">
          <div class="code-head">
            <span class="fname">mcp.json — hosted</span>
            <button class="copy-btn" data-copy="cfgHosted" type="button">کپی</button>
          </div>
          <div class="code-body">
<pre class="code" id="cfgHosted">{
  "mcpServers": {
    "torob": {
      "url": "https://torob-mcp.mmdju3.workers.dev/mcp"
    }
  }
}</pre>
          </div>
        </div>
        <div class="code-card reveal" data-d="1">
          <div class="code-head">
            <span class="fname">mcp.json — local, no limit</span>
            <button class="copy-btn" data-copy="cfgLocal" type="button">کپی</button>
          </div>
          <div class="code-body">
<pre class="code" id="cfgLocal">{
  "mcpServers": {
    "torob": {
      "command": "npx",
      "args": ["-y", "github:mmdju/torob-mcp"]
    }
  }
}</pre>
          </div>
        </div>
      </div>

      <div class="secure-note reveal">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.6 8 11 4.6-1.4 8-6 8-11V5l-8-3Zm-1 14-4-4 1.4-1.4L11 13.2l5.6-5.6L18 9l-7 7Z"/></svg>
        <div>
          <b>کپی میزبانی‌شده برای تست سریع است:</b> حداکثر ۲۰ فراخوانی <span class="mono">/mcp</span> در دقیقه برای هر IP و گاهی موقتاً متوقف می‌شود.
          نسخهٔ محلی هیچ محدودیتی از طرف ما ندارد. اعتبار داده‌ها از API عمومی وب ترب است و این پروژه به ترب وابسته نیست.
        </div>
      </div>
    </div>
  </section>

  <!-- ================= TRUST ================= -->
  <section id="trust">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">اعتماد</span>
        <h2 class="sec-title">شفاف، قابل بررسی، و بدون حرف اضافه.</h2>
        <p class="sec-sub">هرچه ادعا می‌شود، خودتان می‌توانید با یک اسکریپت یا یک curl بررسی کنید.</p>
      </div>
      <div class="trust-grid">
        <div class="trust reveal"><div class="ti"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.6 8 11 4.6-1.4 8-6 8-11V5l-8-3Zm-1 14-4-4 1.4-1.4L11 13.2l5.6-5.6L18 9l-7 7Z"/></svg></div><div><h4>فقط خواندنی</h4><p>هر ۱۶ ابزار <span class="mono">readOnlyHint</span> دارند؛ هیچ سفارش، پیام یا تغییری ممکن نیست.</p></div></div>
        <div class="trust reveal" data-d="1"><div class="ti"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z"/></svg></div><div><h4>بدون دادهٔ کاربر</h4><p>نه نشستی، نه حسابی. فقط یک کش کوتاه‌عمر و نگاشت شناسهٔ محصول.</p></div></div>
        <div class="trust reveal" data-d="2"><div class="ti"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"/></svg></div><div><h4>رفتار محترمانه با ترب</h4><p>درخواست‌ها یکی‌یکی و با فاصله؛ چالش ربات گزارش می‌شود، نه دور زده می‌شود.</p></div></div>
        <div class="trust reveal" data-d="3"><div class="ti"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z"/></svg></div><div><h4>یک هسته در همه‌جا</h4><p>Worker، اجرای محلی و بستهٔ MCPB همان کد را اجرا می‌کنند — پس هیچ نسخه‌ای واگرا نمی‌شود.</p></div></div>
      </div>
    </div>
  </section>

  <!-- ================= FAQ ================= -->
  <section id="faq">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">پرسش‌های پرتکرار</span>
        <h2 class="sec-title">چیزهایی که معمولاً می‌پرسند.</h2>
      </div>
      <div class="faq">
        <details class="reveal" open>
          <summary><span class="q">Q</span> کلید API لازم است؟ <span class="ar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5z"/></svg></span></summary>
          <div class="a">نه. هیچ احراز هویت، حساب یا توکنی لازم نیست. ترب خودش API عمومی وب دارد و این سرور از همان می‌خواند — فقط خواندنی.</div>
        </details>
        <details class="reveal">
          <summary><span class="q">Q</span> قیمت‌ها چقدر تازه‌اند؟ <span class="ar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5z"/></svg></span></summary>
          <div class="a">قیمت، موجودی و امتیاز فروشگاه مدام تغییر می‌کنند. پاسخ‌ها دادهٔ زندهٔ ترب را بازتاب می‌دهند، اما همیشه لینک محصول را باز کنید و قبل از خرید روی <span class="mono">torob.com</span> تأیید بگیرید.</div>
        </details>
        <details class="reveal">
          <summary><span class="q">Q</span> تفاوت نسخهٔ میزبانی‌شده و محلی چیست؟ <span class="ar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5z"/></svg></span></summary>
          <div class="a">نسخهٔ میزبانی‌شده یک دمویی سریع است: حداکثر ۲۰ فراخوانی در دقیقه برای هر IP و گاهی متوقف می‌شود، چون ترب به بعضی آدرس‌ها چالش می‌دهد. اجرای محلی هیچ محدودیتی از طرف ما ندارد و درخواست‌ها از اتصال خودتان می‌روند: <code>npx -y github:mmdju/torob-mcp</code>.</div>
        </details>
        <details class="reveal">
          <summary><span class="q">Q</span> چطور مطمئن شوم سرویس زنده است؟ <span class="ar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5z"/></svg></span></summary>
          <div class="a">آدرس <code>/health</code> وضعیت و نسخه را برمی‌گرداند و همان چیزی است که این صفحه هم نمایش می‌دهد. برای بررسی کامل، اسکریپت <code>scripts/verify-live.mjs</code> را در مخزن اجرا کنید.</div>
        </details>
        <details class="reveal">
          <summary><span class="q">Q</span> این پروژه وابسته به ترب است؟ <span class="ar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5z"/></svg></span></summary>
          <div class="a">نه. یک پروژهٔ مستقل با مجوز MIT است و به‌هیچ‌وجه به ترب وابسته یا از طرف آن تأیید نشده. دادهٔ آن از API عمومی وب ترب می‌آید که مستند نیست و ممکن است بدون اطلاع تغییر کند.</div>
        </details>
      </div>
    </div>
  </section>

  <!-- ================= CTA ================= -->
  <section class="cta-section">
    <div class="wrap">
      <div class="cta-band reveal">
        <h2>همین حالا اولین قیمت را بگیر.</h2>
        <p>یک URL به دستیار هوشمندت بده و بگذار برایت قیمت واقعی، همهٔ فروشنده‌ها و تاریخچهٔ قیمت را بیاورد.</p>
        <div class="cta-row" style="justify-content:center">
          <a class="btn btn-primary" href="https://github.com/mmdju/torob-mcp" target="_blank" rel="noopener">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
            ستاره در گیت‌هاب
          </a>
          <a class="btn btn-ghost" href="/mcp">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.4-2.4c.4-.4.4-1 0-1.4z"/></svg>
            نقطهٔ پایانی MCP
          </a>
        </div>
        <p class="fine">مستقل از ترب · مجوز MIT · نسخهٔ <span class="mono" id="verFoot">…</span></p>
      </div>
    </div>
  </section>
</main>

<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="brand" href="#top">
          <span class="mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M5 8h14M12 8v11" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
          </span>
          <b>Torob</b>
          <span>MCP</span>
        </a>
        <p>پل بین ترب و دستیار هوشمند شما. قیمت واقعی، همهٔ فروشنده‌ها و تاریخچهٔ قیمت — بدون کلید، بدون لاگین.</p>
      </div>
      <div class="foot-col">
        <h5>پروژه</h5>
        <a href="https://github.com/mmdju/torob-mcp" target="_blank" rel="noopener">مخزن گیت‌هاب</a>
        <a href="https://github.com/mmdju/torob-mcp/blob/main/docs/tools.md" target="_blank" rel="noopener">مرجع ابزارها</a>
        <a href="https://github.com/mmdju/torob-mcp/blob/main/examples/sample-calls.md" target="_blank" rel="noopener">نمونهٔ فراخوانی‌ها</a>
        <a href="https://github.com/mmdju/torob-mcp/blob/main/CHANGELOG.md" target="_blank" rel="noopener">تغییرات</a>
      </div>
      <div class="foot-col">
        <h5>سرویس</h5>
        <a href="/mcp">صفحهٔ اتصال</a>
        <a href="/health">سلامت سرویس</a>
        <a href="https://github.com/mmdju/torob-mcp/blob/main/SECURITY.md" target="_blank" rel="noopener">امنیت</a>
        <a href="https://github.com/mmdju/torob-mcp/blob/main/LICENSE" target="_blank" rel="noopener">مجوز MIT</a>
      </div>
      <div class="foot-col">
        <h5>ارتباط</h5>
        <a href="https://github.com/mmdju/torob-mcp/issues/new" target="_blank" rel="noopener">گزارش باگ</a>
        <a href="https://x.com/MmdjDev" target="_blank" rel="noopener">X / MmdjDev</a>
        <a href="https://t.me/Mmdju" target="_blank" rel="noopener">تلگرام</a>
      </div>
    </div>
    <div class="foot-bottom">
      <span>پروژه‌ای مستقل — وابسته به ترب نیست. داده از API عمومی وب ترب.</span>
      <span class="links">
        <span class="ver-pill" id="verPill">v—</span>
        <a href="#top">بازگشت به بالا ↑</a>
      </span>
    </div>
  </div>
</footer>

<button id="toTop" type="button" aria-label="بازگشت به بالا">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 6-8 8 1.4 1.4L12 8.8l6.6 6.6L20 14z"/></svg>
</button>

<script>
(function () {
  "use strict";
  var root = document.documentElement;
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse = matchMedia("(pointer: coarse)").matches;
  var faDigits = "۰۱۲۳۴۵۶۷۸۹";
  function fa(n) { return String(n).replace(/\\d/g, function (d) { return faDigits[+d]; }); }

  /* ---------- theme ---------- */
  var KEY = "torob-mcp-theme";
  var meta = document.getElementById("tcm");
  var sun = '<path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-14a1 1 0 0 1 1 1v1.5a1 1 0 0 1-2 0V4a1 1 0 0 1 1-1Zm0 16a1 1 0 0 1 1 1v1.5a1 1 0 0 1-2 0V20a1 1 0 0 1 1-1ZM4 4a1 1 0 0 1 1.4 0L6.5 5.1A1 1 0 0 1 5.1 6.5L4 5.4A1 1 0 0 1 4 4Zm13.5 13.5a1 1 0 0 1 1.4 0l1.1 1.1a1 1 0 0 1-1.4 1.4l-1.1-1.1a1 1 0 0 1 0-1.4ZM20 4a1 1 0 0 1 0 1.4L18.9 6.5a1 1 0 0 1-1.4-1.4L18.6 4A1 1 0 0 1 20 4ZM6.5 17.5a1 1 0 0 1 0 1.4L5.4 20A1 1 0 0 1 4 18.6l1.1-1.1a1 1 0 0 1 1.4 0ZM3 12a1 1 0 0 1 1-1h1.5a1 1 0 0 1 0 2H4a1 1 0 0 1-1-1Zm16 0a1 1 0 0 1 1-1h1.5a1 1 0 0 1 0 2H20a1 1 0 0 1-1-1Z"/>';
  var moon = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
  var themeI = document.getElementById("themeI");
  var themeB = document.getElementById("themeB");
  function apply(theme, remember) {
    root.setAttribute("data-theme", theme);
    if (meta) meta.setAttribute("content", theme === "dark" ? "#08080d" : "#f6f6f8");
    if (themeI) themeI.innerHTML = theme === "dark" ? sun : moon;
    if (themeB) themeB.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    if (remember) { try { localStorage.setItem(KEY, theme); } catch (e) {} }
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"), false);
  if (themeB) themeB.addEventListener("click", function () {
    apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });

  /* ---------- nav + progress + to top ---------- */
  var nav = document.getElementById("nav");
  var prog = document.getElementById("prog");
  var toTop = document.getElementById("toTop");
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog) prog.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
    if (nav) nav.classList.toggle("stuck", y > 12);
    if (toTop) toTop.classList.toggle("show", y > 700);
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () {
    scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  });

  /* ---------- reveal on scroll ---------- */
  var revealEls = [].slice.call(document.querySelectorAll(".reveal"));
  if (calm || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
    var cc = document.getElementById("chartCard"); if (cc) cc.classList.add("in");
    var oc = document.getElementById("offersCard"); if (oc) oc.classList.add("in");
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });

    var seen = new WeakSet();
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting || seen.has(e.target)) return;
        seen.add(e.target);
        var el = e.target;
        el.classList.add("in");
        if (el.id === "offersCard") {
          [].forEach.call(el.querySelectorAll(".bar span"), function (b, i) {
            setTimeout(function () { b.style.width = b.getAttribute("data-w") + "%"; }, 120 + i * 110);
          });
        }
        if (el.id === "chartCard") { /* css handles the draw */ }
        io2.unobserve(el);
      });
    }, { threshold: 0.3 });
    ["offersCard", "chartCard"].forEach(function (id) {
      var el = document.getElementById(id); if (el) io2.observe(el);
    });
  }

  /* ---------- 3D scene tilt ---------- */
  var scene = document.getElementById("scene");
  if (scene && !calm && !coarse) {
    var raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    function tick() {
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
      scene.style.setProperty("--mx", cx.toFixed(4));
      scene.style.setProperty("--my", cy.toFixed(4));
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(tick);
      else raf = 0;
    }
    addEventListener("pointermove", function (e) {
      var r = scene.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      tx = Math.max(-1, Math.min(1, tx)); ty = Math.max(-1, Math.min(1, ty));
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    scene.addEventListener("pointerleave", function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(tick); });
  }

  /* ---------- feature card glow follows pointer ---------- */
  if (!coarse && !calm) {
    var offersCard = document.getElementById("offersCard");
    if (offersCard) {
      offersCard.addEventListener("pointermove", function (e) {
        var r = offersCard.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        offersCard.style.transform =
          "perspective(1200px) rotateY(" + (px * 7).toFixed(2) + "deg) rotateX(" + (-py * 5).toFixed(2) + "deg)";
      }, { passive: true });
      offersCard.addEventListener("pointerleave", function () { offersCard.style.transform = ""; });
    }
  }
  if (!coarse) {
    [].forEach.call(document.querySelectorAll(".feature"), function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--px", (e.clientX - r.left) + "px");
        card.style.setProperty("--py", (e.clientY - r.top) + "px");
      }, { passive: true });
    });
  }

  /* ---------- demo ---------- */
  var K = 'class="k"', S = 'class="s"', N = 'class="n"', C = 'class="c"', B = 'class="b"';
  function t(cls, txt) { return "<span " + cls + ">" + txt + "</span>"; }
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  var DEMOS = [
    {
      q: "ارزون‌ترین آیفون ۱۳ کجاست؟",
      body:
        t(C, "// tools/call → search_products") + "\\n" +
        t(B, "POST") + " /mcp\\n" +
        "{\\n" +
        '  ' + t(K, '"jsonrpc"') + ': "2.0", ' + t(K, '"id"') + ': 1, ' + t(K, '"method"') + ': "tools/call",\\n' +
        '  ' + t(K, '"params"') + ': {\\n' +
        '    ' + t(K, '"name"') + ': ' + t(S, '"search_products"') + ',\\n' +
        '    ' + t(K, '"arguments"') + ': { ' + t(K, '"query"') + ': ' + t(S, '"آیفون ۱۳"') + ', ' + t(K, '"limit"') + ': 2 }\\n' +
        "  }\\n" +
        "}\\n\\n" +
        t(C, "// 200 OK · چند کیلوبایت، نه ۷۰") + "\\n" +
        "{\\n" +
        '  ' + t(K, '"query"') + ': ' + t(S, '"آیفون ۱۳"') + ',\\n' +
        '  ' + t(K, '"total_matches"') + ': ' + t(N, "1284") + ',\\n' +
        '  ' + t(K, '"price_range_toman"') + ': { ' + t(K, '"min"') + ': ' + t(N, "41200000") + ', ' + t(K, '"max"') + ': ' + t(N, "58900000") + ' },\\n' +
        '  ' + t(K, '"products"') + ': [\\n' +
        '    { ' + t(K, '"prk"') + ': ' + t(S, '"prk-a1b2…"') + ', ' + t(K, '"name_fa"') + ': ' + t(S, '"آیفون ۱۳ ۱۲۸ گیگابایت"') + ',\\n' +
        '      ' + t(K, '"price_toman"') + ': ' + t(N, "41200000") + ', ' + t(K, '"available"') + ': ' + t(N, "true") + ',\\n' +
        '      ' + t(K, '"shop_name"') + ': ' + t(S, '"دیجی‌کالا"') + ',\\n' +
        '      ' + t(K, '"url"') + ': ' + t(S, '"https://torob.com/p/prk-a1b2…/"') + ' },\\n' +
        '    { ' + t(K, '"prk"') + ': ' + t(S, '"prk-e5f6…"') + ', ' + t(K, '"name_fa"') + ': ' + t(S, '"آیفون ۱۳ ۲۵۶ گیگابایت"') + ',\\n' +
        '      ' + t(K, '"price_toman"') + ': ' + t(N, "48600000") + ', ' + t(K, '"available"') + ': ' + t(N, "true") + ',\\n' +
        '      ' + t(K, '"shop_name"') + ': ' + t(S, '"تکنولایف"') + ' }\\n' +
        "  ]\\n" +
        "}"
    },
    {
      q: "قیمت این گوشی الان خوبه یا صبر کنم؟",
      body:
        t(C, "// tools/call → price_history") + "\\n" +
        t(B, "POST") + " /mcp\\n" +
        "{\\n" +
        '  ' + t(K, '"method"') + ': "tools/call",\\n' +
        '  ' + t(K, '"params"') + ': {\\n' +
        '    ' + t(K, '"name"') + ': ' + t(S, '"price_history"') + ',\\n' +
        '    ' + t(K, '"arguments"') + ': { ' + t(K, '"prk"') + ': ' + t(S, '"prk-a1b2…"') + ' }\\n' +
        "  }\\n" +
        "}\\n\\n" +
        t(C, "// 200 OK · سری‌ها برچسب خود ترب را دارند") + "\\n" +
        "{\\n" +
        '  ' + t(K, '"prk"') + ': ' + t(S, '"prk-a1b2…"') + ',\\n' +
        '  ' + t(K, '"window"') + ': { ' + t(K, '"from"') + ': ' + t(S, '"2026-01"') + ', ' + t(K, '"to"') + ': ' + t(S, '"2026-12"') + ', ' + t(K, '"points"') + ': 12 },\\n' +
        '  ' + t(K, '"series"') + ': [{\\n' +
        '    ' + t(K, '"label"') + ': ' + t(S, '"کمترین قیمت"') + ',\\n' +
        '    ' + t(K, '"points"') + ': [{ ' + t(K, '"date"') + ': ' + t(S, '"2026-01"') + ', ' + t(K, '"value"') + ': ' + t(N, "27800000") + ' },\\n' +
        '               { ' + t(K, '"date"') + ': ' + t(S, '"2026-07"') + ', ' + t(K, '"value"') + ': ' + t(N, "25400000") + ' },\\n' +
        '               { ' + t(K, '"date"') + ': ' + t(S, '"2026-12"') + ', ' + t(K, '"value"') + ': ' + t(N, "23897000") + ' }],\\n' +
        '    ' + t(K, '"lowest"') + ': { ' + t(K, '"date"') + ': ' + t(S, '"2026-12"') + ', ' + t(K, '"value"') + ': ' + t(N, "23897000") + ' }\\n' +
        "  }],\\n" +
        '  ' + t(K, '"reading"') + ': ' + t(S, '"کف قیمت در دی ثبت شده است."') + ',\\n' +
        '  ' + t(K, '"last_modified"') + ': ' + t(S, '"۳ روز پیش"') + "\\n" +
        "}"
    },
    {
      q: "این دو مدل رو مقایسه کن.",
      body:
        t(C, "// tools/call → compare_products") + "\\n" +
        t(B, "POST") + " /mcp\\n" +
        "{\\n" +
        '  ' + t(K, '"method"') + ': "tools/call",\\n' +
        '  ' + t(K, '"params"') + ': {\\n' +
        '    ' + t(K, '"name"') + ': ' + t(S, '"compare_products"') + ',\\n' +
        '    ' + t(K, '"arguments"') + ': {\\n' +
        '      ' + t(K, '"products"') + ': [\\n' +
        '        { ' + t(K, '"prk"') + ': ' + t(S, '"prk-a1b2…"') + ', ' + t(K, '"details_url"') + ': ' + t(S, '"…"') + ' },\\n' +
        '        { ' + t(K, '"prk"') + ': ' + t(S, '"prk-e5f6…"') + ', ' + t(K, '"details_url"') + ': ' + t(S, '"…"') + ' }\\n' +
        "      ]\\n" +
        "    }\\n" +
        "  }\\n" +
        "}\\n\\n" +
        t(C, "// 200 OK · فقط چیزی که واقعاً متفاوت است") + "\\n" +
        "{\\n" +
        '  ' + t(K, '"products"') + ': [{ ' + t(K, '"name_fa"') + ': ' + t(S, '"گوشی A"') + ' }, { ' + t(K, '"name_fa"') + ': ' + t(S, '"گوشی B"') + ' }],\\n' +
        '  ' + t(K, '"differences"') + ': [\\n' +
        '    { ' + t(K, '"spec"') + ': ' + t(S, '"ظرفیت باتری"') + ', ' + t(K, '"values"') + ': [' + t(S, '"۴۰۰۰"') + ', ' + t(S, '"۵۰۰۰"') + '] },\\n' +
        '    { ' + t(K, '"spec"') + ': ' + t(S, '"وزن"') + ', ' + t(K, '"values"') + ': [' + t(S, '"۱۸۴ گرم"') + ', ' + t(S, '"۱۶۹ گرم"') + '] }\\n' +
        "  ],\\n" +
        '  ' + t(K, '"price_spread_toman"') + ': ' + t(N, "3200000") + "\\n" +
        "}"
    },
    {
      q: "بهترین هدفون زیر ۳ میلیون تومان.",
      body:
        t(C, "// tools/call → find_best_value") + "\\n" +
        t(B, "POST") + " /mcp\\n" +
        "{\\n" +
        '  ' + t(K, '"method"') + ': "tools/call",\\n' +
        '  ' + t(K, '"params"') + ': {\\n' +
        '    ' + t(K, '"name"') + ': ' + t(S, '"find_best_value"') + ',\\n' +
        '    ' + t(K, '"arguments"') + ': {\\n' +
        '      ' + t(K, '"query"') + ': ' + t(S, '"هدفون بی سیم"') + ',\\n' +
        '      ' + t(K, '"budget_toman"') + ': ' + t(N, "3000000") + ', ' + t(K, '"limit"') + ': 3\\n' +
        "    }\\n" +
        "  }\\n" +
        "}\\n\\n" +
        t(C, "// 200 OK · رتبه‌بندی بر اساس چیزی که بودجه به آن می‌رسد") + "\\n" +
        "{\\n" +
        '  ' + t(K, '"budget_toman"') + ': ' + t(N, "3000000") + ',\\n' +
        '  ' + t(K, '"picks"') + ': [\\n' +
        '    { ' + t(K, '"rank"') + ': 1, ' + t(K, '"name_fa"') + ': ' + t(S, '"هدفون مدل P47"') + ',\\n' +
        '      ' + t(K, '"price_toman"') + ': ' + t(N, "238970") + ', ' + t(K, '"shop_name"') + ': ' + t(S, '"دیجی‌کالا"') + ' },\\n' +
        '    { ' + t(K, '"rank"') + ': 2, ' + t(K, '"name_fa"') + ': ' + t(S, '"هدفون مدل P9"') + ',\\n' +
        '      ' + t(K, '"price_toman"') + ': ' + t(N, "410000") + ', ' + t(K, '"shop_name"') + ': ' + t(S, '"پخش صوت"') + ' },\\n' +
        '    { ' + t(K, '"rank"') + ': 3, ' + t(K, '"name_fa"') + ': ' + t(S, '"هدفون مدل X2"') + ',\\n' +
        '      ' + t(K, '"price_toman"') + ': ' + t(N, "890000") + ', ' + t(K, '"shop_name"') + ': ' + t(S, '"تکنولایف"') + ' }\\n' +
        "  ]\\n" +
        "}"
    }
  ];

  var codeEl = document.getElementById("demoCode");
  var qEl = document.getElementById("demoQ");
  var tabs = [].slice.call(document.querySelectorAll(".demo-tabs .tab"));
  var typeTimer = null, current = 0;

  // The code is HTML with spans, so typing walks the markup: tags are emitted
  // whole (never split mid-tag) and only text characters are revealed.
  function typeOut(html, onDone) {
    var units = [], i = 0;
    while (i < html.length) {
      if (html.charAt(i) === "<") {
        var end = html.indexOf(">", i);
        if (end < 0) end = html.length - 1;
        units.push(html.slice(i, end + 1));
        i = end + 1;
      } else {
        units.push(html.charAt(i));
        i++;
      }
    }
    var k = 0;
    if (calm) { codeEl.innerHTML = html; if (onDone) onDone(); return; }
    (function step() {
      // reveal a few characters per frame for speed
      var chunk = 3;
      while (chunk-- > 0 && k < units.length) { k++; }
      codeEl.innerHTML = units.slice(0, k).join("");
      if (k < units.length) typeTimer = setTimeout(step, 8);
      else if (onDone) onDone();
    })();
  }

  function show(i) {
    current = i;
    tabs.forEach(function (b) { b.setAttribute("aria-selected", String(+b.dataset.i === i)); });
    if (typeTimer) { clearTimeout(typeTimer); typeTimer = null; }
    qEl.textContent = DEMOS[i].q;
    qEl.classList.add("typing");
    typeOut(DEMOS[i].body, function () { qEl.classList.remove("typing"); });
  }
  tabs.forEach(function (b) { b.addEventListener("click", function () { show(+b.dataset.i); }); });

  var demoSection = document.getElementById("demo");
  if (demoSection && "IntersectionObserver" in window) {
    var dio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        dio.disconnect();
        show(0);
      });
    }, { threshold: 0.15 });
    dio.observe(demoSection);
  } else { show(0); }

  /* ---------- copy buttons ---------- */
  function copy(text, btn, label) {
    function ok() {
      var back = btn.textContent;
      btn.textContent = label || "کپی شد";
      btn.classList.add("ok");
      setTimeout(function () { btn.textContent = back; btn.classList.remove("ok"); }, 1500);
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); ok(); } catch (e) {}
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, fallback);
    } else fallback();
  }
  [].forEach.call(document.querySelectorAll("[data-copy]"), function (btn) {
    btn.addEventListener("click", function () {
      var src = document.getElementById(btn.getAttribute("data-copy"));
      if (src) copy(src.textContent, btn);
    });
  });
  var epCopy = document.getElementById("epCopy");
  if (epCopy) epCopy.addEventListener("click", function () {
    var el = document.getElementById("epText");
    copy(el ? el.textContent.trim() : "", epCopy);
  });

  /* ---------- counters ---------- */
  function countUp(el, target) {
    if (!el || typeof target !== "number" || !isFinite(target)) return;
    if (calm) { el.textContent = fa(target); return; }
    var from = 0, t0 = null, dur = 1100;
    el.textContent = fa(0);
    (function step(t) {
      if (t0 === null) t0 = t || performance.now();
      var p = Math.min(((t || performance.now()) - t0) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fa(Math.round(from + (target - from) * e));
      if (p < 1) requestAnimationFrame(step);
    })();
  }
  var statVals = [].slice.call(document.querySelectorAll("[data-count]"));
  if (statVals.length) {
    if (calm || !("IntersectionObserver" in window)) {
      statVals.forEach(function (el) { countUp(el, +el.dataset.count); });
    } else {
      var sio = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          countUp(e.target, +e.target.dataset.count);
          sio.unobserve(e.target);
        });
      }, { threshold: 0.6 });
      statVals.forEach(function (el) { sio.observe(el); });
    }
  }

  /* ---------- helpers for the live data ---------- */
  function setText(id, value) {
    var el = document.getElementById(id);
    if (el && value !== undefined && value !== null && value !== "") el.textContent = value;
  }
  function compact(n) {
    if (typeof n !== "number") return "—";
    if (n < 1000) return fa(n);
    return fa((n / 1000).toFixed(n < 10000 ? 1 : 0).replace(/\\.0$/, "")) + " هزار";
  }

  /* ---------- live service health ---------- */
  fetch("https://torob-mcp.mmdju3.workers.dev/health", { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      if (!j || !j.ok) throw new Error("not ok");
      var v = j.version ? "v" + j.version : "…";
      setText("stVersion", v);
      setText("verFoot", j.version || "—");
      setText("verPill", v);
    })
    .catch(function () {
      var el = document.getElementById("stVersion");
      if (el) el.textContent = "—";
      var p = document.getElementById("verPill");
      if (p) p.textContent = "v—";
    });

  /* ---------- live GitHub stars and forks ---------- */
  fetch("https://api.github.com/repos/mmdju/torob-mcp", { headers: { accept: "application/vnd.github+json" } })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("gh")); })
    .then(function (j) {
      var stars = j.stargazers_count, forks = j.forks_count;
      setText("stars", compact(stars));
      setText("stars2", compact(stars));
      setText("stStars", compact(stars));
      setText("stForks", compact(forks));
    })
    .catch(function () {
      ["stars", "stars2", "stStars", "stForks"].forEach(function (id) { setText(id, "—"); });
    });

  /* ---------- scrollspy for the nav ---------- */
  var navLinks = [].slice.call(document.querySelectorAll(".nav-links a"));
  var sections = navLinks.map(function (a) {
    var href = a.getAttribute("href");
    return { a: a, el: href && href.length > 1 ? document.querySelector(href) : null };
  }).filter(function (o) { return o.el; });
  if (sections.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        sections.forEach(function (o) { o.a.classList.toggle("active", o.el === e.target); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (o) { spy.observe(o.el); });
  }

  /* ---------- smooth anchor offset for the sticky nav ---------- */
  [].forEach.call(document.querySelectorAll('a[href^="#"]'), function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var top = el.getBoundingClientRect().top + (window.scrollY || 0) - 76;
      scrollTo({ top: top, behavior: calm ? "auto" : "smooth" });
    });
  });
})();
</script>
</body>
</html>
`;
// Human-friendly guide for GET /mcp (agents use POST, untouched).
// Generated from ../landing/torob-mcp-page.html - edit that file, then run: node scripts/gen-landing.mjs
 export const MCP_PAGE = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اتصال · Torob MCP</title>
<link rel="canonical" href="https://torob-mcp.mmdju3.workers.dev/mcp">
<meta name="robots" content="noindex, follow">
<meta name="keywords" content="ترب MCP, Torob MCP, MCP سرور ترب, اتصال ترب به هوش مصنوعی, قیمت ترب">
<meta property="og:locale" content="fa_IR">
<meta name="og:locale:alternate" content="en_US">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Torob MCP">
<link rel="manifest" href='data:application/manifest+json,%7B%22name%22%3A%22Torob%20MCP%22%2C%22short_name%22%3A%22Torob%20MCP%22%2C%22display%22%3A%22standalone%22%2C%22dir%22%3A%22rtl%22%2C%22lang%22%3A%22fa%22%2C%22start_url%22%3A%22.%22%2C%22background_color%22%3A%22%23f6f6f8%22%2C%22theme_color%22%3A%22%23e5122e%22%7D'>
<meta name="description" content="نقطهٔ پایانی MCP ترب — یک URL برای اتصال دستیار هوشمند، بدون کلید و بدون لاگین.">
<meta name="theme-color" id="tcm" content="#f6f6f8">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Torob MCP">
<meta property="og:title" content="اتصال به Torob MCP">
<meta property="og:description" content="این آدرس مخصوص اتصال دستیار هوشمند است، نه مرورگر.">
<meta property="og:url" content="https://torob-mcp.mmdju3.workers.dev/mcp">
<meta property="og:image" content="https://torob-mcp.mmdju3.workers.dev/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="اتصال به Torob MCP">
<meta name="twitter:image" content="https://torob-mcp.mmdju3.workers.dev/og.png">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='18' fill='%23e5122e'/%3E%3Cpath d='M17 23h30M32 23v22' stroke='%23fff' stroke-width='6' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="apple-touch-icon" href="/og.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<style>
  @font-face {
    font-family: "Doran"; font-style: normal; font-weight: 400; font-display: swap;
    src: url("/doran-400.woff2") format("woff2");
  }
  @font-face {
    font-family: "Doran"; font-style: normal; font-weight: 500; font-display: swap;
    src: url("/doran-500.woff2") format("woff2");
  }
  @font-face {
    font-family: "Doran"; font-style: normal; font-weight: 700; font-display: swap;
    src: url("/doran-700.woff2") format("woff2");
  }
  @font-face {
    font-family: "Doran"; font-style: normal; font-weight: 800; font-display: swap;
    src: url("/doran-800.woff2") format("woff2");
  }

  :root {
    --brand: #e5122e;
    --brand-2: #ff4d63;
    --brand-3: #9e0d20;
    --ink: #12121a;
    --muted: #61616e;
    --faint: #8c8c99;
    --bg: #f5f5f8;
    --card: rgba(255, 255, 255, .82);
    --card-solid: #ffffff;
    --line: rgba(18, 18, 26, .08);
    --line-strong: rgba(18, 18, 26, .14);
    --shadow-sm: 0 1px 2px rgba(18, 18, 26, .05), 0 4px 14px rgba(18, 18, 26, .05);
    --shadow-lg: 0 8px 24px rgba(18, 18, 26, .09), 0 40px 90px rgba(18, 18, 26, .16);
    --grid: rgba(18, 18, 26, .055);
    --code-bg: #131320;
    --font: "Doran", "Vazirmatn", system-ui, -apple-system, sans-serif;
    --font-latin: "Outfit", "Doran", system-ui, sans-serif;
    --font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    color-scheme: light;
  }
  html[data-theme="dark"] {
    --ink: #f4f4f7;
    --muted: #a5a5b4;
    --faint: #7c7c8c;
    --bg: #08080d;
    --card: rgba(22, 22, 31, .72);
    --card-solid: #14141d;
    --line: rgba(255, 255, 255, .09);
    --line-strong: rgba(255, 255, 255, .16);
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, .5), 0 4px 16px rgba(0, 0, 0, .35);
    --shadow-lg: 0 10px 30px rgba(0, 0, 0, .55), 0 50px 110px rgba(0, 0, 0, .6);
    --grid: rgba(255, 255, 255, .06);
    --code-bg: #0b0b12;
    color-scheme: dark;
  }

  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  body {
    margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 26px 18px;
    font-family: var(--font); background: var(--bg); color: var(--ink);
    line-height: 1.9; overflow-x: hidden;
    transition: background-color .35s ease, color .35s ease;
  }
  .aurora { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .aurora i { position: absolute; display: block; border-radius: 50%; filter: blur(70px); opacity: .5; }
  html[data-theme="dark"] .aurora i { opacity: .4; }
  .aurora .a1 { width: 560px; height: 560px; top: -220px; right: -120px; background: radial-gradient(circle, rgba(255, 77, 99, .5), transparent 68%); animation: drift 26s ease-in-out infinite; }
  .aurora .a2 { width: 520px; height: 520px; bottom: -240px; left: -160px; background: radial-gradient(circle, rgba(255, 176, 32, .28), transparent 70%); animation: drift 32s ease-in-out infinite reverse; }
  @keyframes drift { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(-36px, 46px, 0) scale(1.12); } }
  .page-grid {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px);
    background-size: 60px 60px;
    mask-image: radial-gradient(ellipse 70% 60% at 50% 30%, #000 10%, transparent 78%);
    -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 30%, #000 10%, transparent 78%);
  }
  main {
    position: relative; z-index: 1; width: 100%; max-width: 600px; text-align: center;
    padding: 34px 26px 30px; border-radius: 26px;
    background: var(--card); border: 1px solid var(--line);
    -webkit-backdrop-filter: blur(20px) saturate(170%); backdrop-filter: blur(20px) saturate(170%);
    box-shadow: var(--shadow-lg);
    opacity: 0; transform: translateY(14px); animation: rise .7s cubic-bezier(.2,.7,.3,1) .05s forwards;
  }
  @keyframes rise { to { opacity: 1; transform: none; } }
  .topbar { display: flex; justify-content: center; margin-bottom: 18px; }
  .icon-btn {
    width: 34px; height: 34px; border-radius: 50%; border: 1px solid var(--line);
    background: transparent; color: var(--muted); cursor: pointer; display: grid; place-items: center;
    transition: .2s;
  }
  .icon-btn:hover { color: var(--ink); border-color: var(--line-strong); transform: translateY(-1px); }
  .icon-btn svg { width: 16px; height: 16px; fill: currentColor; }
  .mark {
    width: 56px; height: 56px; border-radius: 18px; margin: 0 auto 16px;
    background: linear-gradient(140deg, var(--brand-2), var(--brand) 45%, var(--brand-3));
    display: grid; place-items: center; color: #fff;
    box-shadow: 0 12px 30px rgba(229, 18, 46, .38), inset 0 1px 0 rgba(255, 255, 255, .35);
    animation: float 6s ease-in-out infinite;
  }
  @keyframes float { 0%,100% { transform: translateY(0) rotate(-2deg); } 50% { transform: translateY(-6px) rotate(2deg); } }
  .mark svg { width: 26px; height: 26px; }
  h1 {
    font-family: var(--font-latin); font-size: 30px; font-weight: 800; margin: 0 0 4px;
    letter-spacing: -.02em; direction: ltr;
  }
  h1 b { color: var(--brand); }
  .sub { font-size: 14px; color: var(--muted); margin: 0 0 22px; }
  .sub b { color: var(--ink); }
  .endpoint {
    display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 14px;
    background: var(--code-bg); border: 1px solid rgba(255, 255, 255, .09); margin-bottom: 14px;
  }
  .endpoint .dot { width: 7px; height: 7px; border-radius: 50%; background: #12b981; flex: none; box-shadow: 0 0 8px #12b981; }
  .endpoint code {
    font-family: var(--font-mono); font-size: 12px; color: #fff; direction: ltr;
    flex: 1; overflow: auto; white-space: nowrap; text-align: left;
  }
  .endpoint button {
    font-family: var(--font); font-size: 11.5px; font-weight: 600; color: #fff; cursor: pointer;
    background: rgba(255, 255, 255, .1); border: 1px solid rgba(255, 255, 255, .16);
    border-radius: 9px; padding: 5px 13px; transition: .2s; white-space: nowrap;
  }
  .endpoint button:hover { background: rgba(255, 255, 255, .18); }
  .endpoint button.ok { background: rgba(18, 185, 129, .22); border-color: rgba(18, 185, 129, .4); color: #8ce99a; }
  .steps { display: flex; flex-wrap: wrap; gap: 7px; justify-content: center; margin-bottom: 20px; }
  .steps span {
    font-size: 11.5px; font-weight: 500; color: var(--muted);
    background: var(--card-solid); border: 1px solid var(--line);
    border-radius: 999px; padding: 5px 13px; display: inline-flex; align-items: center; gap: 6px;
  }
  .steps span i {
    width: 16px; height: 16px; border-radius: 5px; background: rgba(229, 18, 46, .1);
    color: var(--brand); display: grid; place-items: center; font-size: 9px; font-style: normal; font-weight: 800;
    font-family: var(--font-latin);
  }
  .links { display: flex; flex-wrap: wrap; gap: 9px; justify-content: center; margin-top: 4px; }
  .links a {
    display: inline-flex; align-items: center; gap: 7px; height: 42px; padding: 0 20px;
    border-radius: 999px; font-size: 13px; font-weight: 700; text-decoration: none;
    border: 1px solid var(--line-strong); color: var(--ink); background: var(--card-solid);
    box-shadow: var(--shadow-sm); transition: transform .2s, box-shadow .2s;
  }
  .links a:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
  .links a.primary {
    color: #fff; border-color: transparent;
    background: linear-gradient(135deg, var(--brand-2), var(--brand) 55%, var(--brand-3));
    box-shadow: 0 10px 26px rgba(229, 18, 46, .32), inset 0 1px 0 rgba(255, 255, 255, .28);
  }
  .links a svg { width: 15px; height: 15px; fill: currentColor; }
  .note { font-size: 11px; color: var(--faint); margin: 18px 0 0; line-height: 1.9; }
  .note a { color: inherit; }
  .ver { font-family: var(--font-mono); font-size: 10.5px; border: 1px solid var(--line); border-radius: 999px; padding: 1px 9px; direction: ltr; display: inline-block; margin-top: 10px; color: var(--faint); }
  @media (max-width: 480px) {
    main { padding: 26px 18px 22px; border-radius: 22px; }
    h1 { font-size: 24px; }
    .links a { height: 39px; padding: 0 16px; font-size: 12.5px; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; }
    main { opacity: 1; transform: none; }
  }
</style>
</head>
<body>
<div class="aurora" aria-hidden="true"><i class="a1"></i><i class="a2"></i></div>
<div class="page-grid" aria-hidden="true"></div>
<main>
  <div class="topbar">
    <button id="themeB" class="icon-btn" type="button" aria-label="تغییر تم روشن و تیره" title="تغییر تم">
      <svg id="themeI" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
    </button>
  </div>
  <div class="mark" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none"><path d="M5 8h14M12 8v11" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
  </div>
  <h1>Torob <b>MCP</b></h1>
  <p class="sub">این آدرس مخصوص <b>اتصال دستیار هوشمند</b> است، نه مرورگر.<br>یک URL، بدون کلید، بدون لاگین.</p>

  <div class="endpoint">
    <span class="dot" aria-hidden="true"></span>
    <code id="mcpUrl">https://torob-mcp.mmdju3.workers.dev/mcp</code>
    <button id="mcpCopy" type="button"><span id="mcpCopyT">کپی</span></button>
  </div>

  <div class="steps">
    <span><i>1</i> آدرس را کپی کن</span>
    <span><i>2</i> در کلاینت MCP بگذار</span>
    <span><i>3</i> بدون کلید وصل شو</span>
  </div>

  <div class="links">
    <a class="primary" id="backHome" href="https://torob-mcp.mmdju3.workers.dev/">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 4-8 8 1.4 1.4L11 7.8V20h2V7.8l5.6 5.6L20 12z"/></svg>
      بازگشت به صفحهٔ اصلی
    </a>
    <a href="https://github.com/mmdju/torob-mcp" target="_blank" rel="noopener">
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
      گیت‌هاب
    </a>
  </div>

  <p class="note">
    نسخهٔ میزبانی‌شده یک نسخهٔ تستی سریع است: حداکثر ۲۰ فراخوانی در دقیقه برای هر IP.<br>
    نسخهٔ محلی بدون محدودیت: <span class="mono" style="font-family:var(--font-mono);direction:ltr;display:inline-block">npx -y github:mmdju/torob-mcp</span>
  </p>
  <span class="ver" id="verPill">v—</span>
</main>
<script>
(function () {
  "use strict";
  var root = document.documentElement;
  var KEY = "torob-mcp-theme";
  var meta = document.getElementById("tcm");
  var sun = '<path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-14a1 1 0 0 1 1 1v1.5a1 1 0 0 1-2 0V4a1 1 0 0 1 1-1Zm0 16a1 1 0 0 1 1 1v1.5a1 1 0 0 1-2 0V20a1 1 0 0 1 1-1ZM4 4a1 1 0 0 1 1.4 0L6.5 5.1A1 1 0 0 1 5.1 6.5L4 5.4A1 1 0 0 1 4 4Zm13.5 13.5a1 1 0 0 1 1.4 0l1.1 1.1a1 1 0 0 1-1.4 1.4l-1.1-1.1a1 1 0 0 1 0-1.4ZM20 4a1 1 0 0 1 0 1.4L18.9 6.5a1 1 0 0 1-1.4-1.4L18.6 4A1 1 0 0 1 20 4ZM6.5 17.5a1 1 0 0 1 0 1.4L5.4 20A1 1 0 0 1 4 18.6l1.1-1.1a1 1 0 0 1 1.4 0ZM3 12a1 1 0 0 1 1-1h1.5a1 1 0 0 1 0 2H4a1 1 0 0 1-1-1Zm16 0a1 1 0 0 1 1-1h1.5a1 1 0 0 1 0 2H20a1 1 0 0 1-1-1Z"/>';
  var moon = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
  var themeI = document.getElementById("themeI");
  var themeB = document.getElementById("themeB");
  function apply(theme, remember) {
    root.setAttribute("data-theme", theme);
    if (meta) meta.setAttribute("content", theme === "dark" ? "#08080d" : "#f6f6f8");
    if (themeI) themeI.innerHTML = theme === "dark" ? sun : moon;
    if (remember) { try { localStorage.setItem(KEY, theme); } catch (e) {} }
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"), false);
  if (themeB) themeB.addEventListener("click", function () {
    apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });

  var copyBtn = document.getElementById("mcpCopy");
  var copyT = document.getElementById("mcpCopyT");
  var urlEl = document.getElementById("mcpUrl");
  var URL_TEXT = "https://torob-mcp.mmdju3.workers.dev/mcp";
  function done(ok) {
    if (!copyT) return;
    var back = copyT.textContent;
    copyT.textContent = ok ? "کپی شد" : "کپی کن";
    if (copyBtn) copyBtn.classList.add("ok");
    setTimeout(function () { copyT.textContent = back; if (copyBtn) copyBtn.classList.remove("ok"); }, 1500);
  }
  if (copyBtn) copyBtn.addEventListener("click", function () {
    var text = urlEl ? urlEl.textContent.trim() : URL_TEXT;
    if (!text) text = URL_TEXT;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      return;
    }
    var i = document.createElement("input");
    i.value = text; document.body.appendChild(i); i.select();
    try { document.execCommand("copy"); done(true); } catch (e) { done(false); }
    document.body.removeChild(i);
  });

  var pill = document.getElementById("verPill");
  fetch("https://torob-mcp.mmdju3.workers.dev/health", { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (pill && j && j.version) pill.textContent = "v" + j.version; })
    .catch(function () {});
})();
</script>
</body>
</html>
`;
