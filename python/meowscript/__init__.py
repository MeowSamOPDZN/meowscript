"""MeowScript turns easy lines into a pro web page.

One line looks like this: heading**Hello World!**
Pick a look first: template**saas**
"""

import datetime
import html as _html
import re

from ._shared import APP_CSS, APP_RUNTIME, BACKEND_JS

__version__ = "0.6.0"

THEMES = {
    "light": dict(bg="#fff8f0", fg="#23202b", accent="#7c4dff", accent2="#ff8fab", card="#ffffff", muted="#6b6478", line="#eadff2"),
    "dark": dict(bg="#12101a", fg="#f5f1ff", accent="#a78bfa", accent2="#f472b6", card="#1e1a2e", muted="#a79fc0", line="#2e2847"),
    "pink": dict(bg="#fff0f6", fg="#3d1230", accent="#e64980", accent2="#9775fa", card="#ffffff", muted="#8a5a74", line="#f6d3e3"),
    "blue": dict(bg="#eef6ff", fg="#102a43", accent="#1971c2", accent2="#22b8cf", card="#ffffff", muted="#5a728c", line="#d3e6f7"),
    "green": dict(bg="#eefbf3", fg="#123524", accent="#2b8a3e", accent2="#94d82d", card="#ffffff", muted="#5c7a68", line="#d2efdc"),
    "sunset": dict(bg="#fff4e6", fg="#3d2200", accent="#e8590c", accent2="#f08c00", card="#fffaf2", muted="#8c6a4a", line="#f3ddc2"),
}

# a template is a full pro look in one word
TEMPLATES = {
    "modal": dict(theme="dark", bg="#000000", fg="#ffffff", accent="#7bf36a", accent2="#4ade80", card="#0b0f0b", muted="#b8b8b8", line="#232323", font="inter", radius="16px", hero="center", plain=True, pill=True),
    "saas": dict(theme="light", bg="#f7f8ff", fg="#14142b", accent="#5b5bd6", accent2="#00b8d9", card="#ffffff", muted="#5d5d7a", line="#e3e4f5", font="inter", radius="18px", hero="center"),
    "landing": dict(theme="dark", bg="#0d0b1e", fg="#f4f2ff", accent="#8b5cf6", accent2="#ec4899", card="#1b1736", muted="#b3abd6", line="#2d2760", font="poppins", radius="22px", hero="center", glow=True),
    "portfolio": dict(theme="dark", bg="#0e0e10", fg="#f2f2f0", accent="#f5c518", accent2="#ff6b35", card="#17171a", muted="#a3a3a0", line="#26262a", font="space", radius="14px", hero="left"),
    "shop": dict(theme="sunset", bg="#fffaf4", fg="#2b1a12", accent="#e8590c", accent2="#f59f00", card="#ffffff", muted="#8a6f5c", line="#f1e0cf", font="poppins", radius="20px", hero="center"),
    "blog": dict(theme="light", bg="#fdfbf7", fg="#26221c", accent="#b3541e", accent2="#e0a458", card="#ffffff", muted="#7a7264", line="#ece4d4", font="serif", radius="12px", hero="left", narrow=True),
    "restaurant": dict(theme="dark", bg="#160f0a", fg="#f7ead9", accent="#d4a24e", accent2="#b3541e", card="#221610", muted="#c2a98c", line="#3a2718", font="serif", radius="16px", hero="center"),
    "app": dict(theme="blue", bg="#f2f7ff", fg="#0b1f3a", accent="#2563eb", accent2="#06b6d4", card="#ffffff", muted="#5b7290", line="#dbeafe", font="inter", radius="26px", hero="center"),
    "social": dict(theme="dark", bg="#0f0f14", fg="#f4f4f8", accent="#7c5cff", accent2="#ff5c8a", card="#1a1a24", muted="#a0a0b4", line="#2a2a3a", font="inter", radius="20px", hero="center", narrow=True),
    "dashboard": dict(theme="blue", bg="#f4f6fb", fg="#101828", accent="#175cd3", accent2="#12b76a", card="#ffffff", muted="#667085", line="#e4e7ec", font="inter", radius="14px", hero="left"),
    "school": dict(theme="light", bg="#fffdf5", fg="#263238", accent="#f59e0b", accent2="#3b82f6", card="#ffffff", muted="#607d8b", line="#fde9c8", font="round", radius="24px", hero="center"),
    "hotel": dict(theme="dark", bg="#101418", fg="#f2ede4", accent="#c9a45c", accent2="#7a5c2e", card="#1a2027", muted="#b0a894", line="#2c333c", font="serif", radius="10px", hero="center"),
    "music": dict(theme="dark", bg="#12081c", fg="#f6efff", accent="#a855f7", accent2="#ec4899", card="#20102f", muted="#b8a3d9", line="#37204d", font="poppins", radius="24px", hero="center", glow=True),
    "news": dict(theme="light", bg="#ffffff", fg="#111111", accent="#c81e1e", accent2="#111111", card="#fafafa", muted="#5f5f5f", line="#e5e5e5", font="serif", radius="6px", hero="left", narrow=True),
    "gym": dict(theme="dark", bg="#0c0d0c", fg="#f2f5f0", accent="#84cc16", accent2="#f97316", card="#171a16", muted="#a3ad9f", line="#2a2f28", font="space", radius="16px", hero="left"),
    "travel": dict(theme="blue", bg="#f2fbff", fg="#0c2d3d", accent="#0891b2", accent2="#f59e0b", card="#ffffff", muted="#5b7d8c", line="#d6eef7", font="poppins", radius="22px", hero="center"),
    "forum": dict(theme="light", bg="#f6f7f9", fg="#1c2430", accent="#2563eb", accent2="#7c3aed", card="#ffffff", muted="#64748b", line="#e2e8f0", font="inter", radius="14px", hero="left", narrow=True),
    "video": dict(theme="dark", bg="#0a0a0a", fg="#f5f5f5", accent="#ef4444", accent2="#f97316", card="#171717", muted="#a3a3a3", line="#2b2b2b", font="inter", radius="16px", hero="left"),
    "clinic": dict(theme="green", bg="#f4fbf8", fg="#12362b", accent="#0e9f6e", accent2="#0ea5e9", card="#ffffff", muted="#5c7a6e", line="#d3efe2", font="inter", radius="20px", hero="center"),
    "realestate": dict(theme="light", bg="#faf8f4", fg="#22201c", accent="#b45309", accent2="#166534", card="#ffffff", muted="#7c766a", line="#ece4d6", font="poppins", radius="16px", hero="center"),
    "jobs": dict(theme="blue", bg="#f7faff", fg="#12263a", accent="#0b66c3", accent2="#00a86b", card="#ffffff", muted="#5d7488", line="#dcebf7", font="inter", radius="16px", hero="center"),
    "game": dict(theme="dark", bg="#0d0a1f", fg="#efeaff", accent="#22d3ee", accent2="#e879f9", card="#1a1433", muted="#aaa0d6", line="#2e2560", font="space", radius="18px", hero="center", glow=True),
}

FONTS = {
    "inter": ("Inter", "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap"),
    "poppins": ("Poppins", "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap"),
    "space": ("'Space Grotesk'", "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap"),
    "serif": ("Georgia", ""),
    "round": ("'Nunito'", "https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&display=swap"),
}

CSS = r'''
  :root{--meow-card:__CARD__;--meow-line:__LINE__;--meow-bg:__BG__}
  *{box-sizing:border-box} [hidden]{display:none!important}
  html{scroll-behavior:smooth}
  body{margin:0;font-family:__FONT__,system-ui,sans-serif;background:__BG__;color:__FG__;line-height:1.6}
  __GRID__
  __GLOW__
  __KNOB_GRADIENT__
  __KNOB_BGIMAGE__
  main{max-width:__WIDE__;__PAD____ALIGN__margin:0 auto;padding:0 22px 80px;__CENTER__}
  h1{font-size:clamp(38px,7vw,68px);line-height:1.04;letter-spacing:-.02em;margin:.35em 0}
  h2{font-size:clamp(27px,4vw,38px);line-height:1.15;margin:1.4em 0 .4em}
  h3{font-size:21px;margin:0 0 8px}
  p{font-size:18px} .small{font-size:14px;color:__MUTED__} .muted{color:__MUTED__}
  a{color:__ACC__} img,video{max-width:100%;border-radius:__RADIUS__;margin:16px 0}
  .nav{position:sticky;top:12px;z-index:50;display:flex;align-items:center;gap:18px;margin:14px 0 30px;
    padding:12px 18px;border:1px solid __LINE__;border-radius:999px;background:__CARD__dd;backdrop-filter:blur(12px);text-align:left}
  .logo{font-weight:800;font-size:20px;color:__FG__;text-decoration:none;margin-right:auto}
  .nav-links{display:flex;gap:20px;align-items:center}
  .nav-links a{color:__FG__;text-decoration:none;font-weight:600;font-size:15px}
  .nav-links a:last-child{background:__ACC__;color:#fff;padding:8px 18px;border-radius:999px}
  .burger{display:none;background:none;border:0;font-size:22px;color:__FG__;cursor:pointer}
  .accent{color:__ACC__}
  .logo-mark{display:inline-block;width:38px;height:25px;margin-right:11px;vertical-align:-3px;
    background:linear-gradient(135deg,#bef264,#4ade80 55%,#16a34a);
    clip-path:polygon(25% 0,50% 42%,75% 0,100% 42%,75% 100%,50% 58%,25% 100%,0 42%)}
  .banner{width:100vw;margin-left:calc(50% - 50vw);overflow:hidden;background:linear-gradient(90deg,__ACC__,__ACC2__);
    color:#fff;padding:9px 0;font-weight:600;font-size:15.5px}
  .banner a{color:inherit}
  .banner-track{display:flex;gap:64px;width:max-content;min-width:200%;justify-content:space-around;animation:meow-marquee 24s linear infinite}
  .banner-track span{white-space:nowrap}
  .banner:hover .banner-track{animation-play-state:paused}
  @keyframes meow-marquee{to{transform:translateX(calc(-50% - 32px))}}
  .btn.white{background:#fff;color:#111;box-shadow:none;border:1px solid #fff}
  .btn.dark{background:#161616;color:#fff;box-shadow:none;border:1px solid #383838}
  .dotart-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px 34px;margin:46px auto;max-width:920px}
  .dotart-grid.one{grid-template-columns:1fr;max-width:430px}
  .dotart{margin:0;text-align:center;color:__ACC__}
  .dotart svg{width:100%;max-width:360px;height:auto;filter:drop-shadow(0 0 9px __ACC__88);animation:dotglow 3.2s ease-in-out infinite alternate}
  .dotart svg text{font:12px ui-monospace,monospace;fill:currentColor}
  .dotart-cap{text-align:center}
  @keyframes dotglow{from{opacity:.82}to{opacity:1}}
  .hero{padding:64px 10px 44px;text-align:__HALIGN__}
  .hero h1{background:linear-gradient(92deg,__FG__ 30%,__ACC__ 75%,__ACC2__);-webkit-background-clip:text;background-clip:text;color:transparent}
  .hero-sub{font-size:clamp(18px,2.6vw,22px);color:__MUTED__;max-width:680px;__HMARGIN__}
  .hero-btns{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px;__HJUST__}
  .badge{display:inline-block;padding:6px 16px;border:1px solid __LINE__;border-radius:999px;background:__CARD__;font-weight:600;font-size:14px;margin-top:20px}
  .section-head{text-align:center;max-width:680px;margin:64px auto 8px}
  .section-head p{color:__MUTED__;margin:0}
  .btn{display:inline-block;background:linear-gradient(92deg,__ACC__,__ACC2__);color:#fff;text-decoration:none;border:0;cursor:pointer;
    font:700 17px inherit;padding:14px 30px;border-radius:999px;margin:10px 4px;box-shadow:0 10px 26px __ACC__44;transition:transform .18s,box-shadow .18s}
  .btn:hover{transform:translateY(-2px);box-shadow:0 16px 34px __ACC__55}
  .btn.ghost{background:transparent;color:__FG__;border:1.5px solid __LINE__;box-shadow:none}
  .btn.light{background:#fff;color:__ACC__}
  .small-btn{padding:10px 22px;font-size:15px}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px;margin:26px 0;text-align:left}
  .card{background:__CARD__;border:1px solid __LINE__;border-radius:__RADIUS__;padding:26px;
    box-shadow:0 6px 24px rgba(0,0,0,.06);transition:transform .2s,box-shadow .2s}
  .card:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(0,0,0,.12)}
  .card p{color:__MUTED__;margin:0 0 10px}
  .price-card{text-align:center;position:relative}
  .price-card.hot{border:2px solid __ACC__;transform:scale(1.03)}
  .pop{position:absolute;top:-14px;left:50%;transform:translateX(-50%);background:__ACC__;color:#fff;
    font-size:13px;font-weight:700;padding:4px 14px;border-radius:999px;white-space:nowrap}
  .price{font-size:36px;font-weight:800;margin:8px 0}
  .ticks{list-style:none;padding:0;text-align:left;line-height:2}
  .ticks li::before{content:"✓ ";color:__ACC__;font-weight:800}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:18px;margin:34px 0;text-align:center}
  .stat strong{display:block;font-size:44px;background:linear-gradient(92deg,__ACC__,__ACC2__);-webkit-background-clip:text;background-clip:text;color:transparent}
  .stat span{color:__MUTED__;font-weight:600}
  .stars{color:#f59f00;letter-spacing:3px;margin-bottom:10px}
  .product{text-align:center} .product img{height:190px;width:100%;object-fit:cover;margin:0 0 14px}
  .product-emoji{font-size:64px;padding:26px 0}
  .person{text-align:center}
  .avatar{width:92px;height:92px;border-radius:50%;object-fit:cover;margin:0 auto 12px}
  .emoji-avatar{display:flex;align-items:center;justify-content:center;font-size:44px;background:__LINE__}
  .steps{counter-reset:step} .step{position:relative;padding-top:56px}
  .step::before{counter-increment:step;content:counter(step);position:absolute;top:20px;left:26px;width:32px;height:32px;
    border-radius:50%;background:__ACC__;color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center}
  .faq{max-width:780px;margin:26px auto;text-align:left}
  .faq details{background:__CARD__;border:1px solid __LINE__;border-radius:14px;padding:16px 20px;margin:10px 0}
  .faq summary{font-weight:700;cursor:pointer;font-size:17px}
  .faq p{color:__MUTED__}
  .gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;margin:26px 0}
  .gallery figure{margin:0} .gallery img{height:220px;width:100%;object-fit:cover;margin:0}
  .gallery figcaption{color:__MUTED__;font-size:14px;margin-top:6px}
  .logos{display:flex;gap:38px;flex-wrap:wrap;justify-content:center;align-items:center;margin:30px 0;color:__MUTED__;
    font-weight:800;font-size:21px;opacity:.75;letter-spacing:.02em}
  .tabs{max-width:820px;margin:30px auto;text-align:left}
  .tab-head{display:flex;gap:8px;flex-wrap:wrap}
  .tab-btn{font:700 15px inherit;padding:10px 20px;border-radius:999px;border:1.5px solid __LINE__;
    background:__CARD__;color:__FG__;cursor:pointer}
  .tab-btn.on{background:__ACC__;color:#fff;border-color:__ACC__}
  .tab-pane{display:none;background:__CARD__;border:1px solid __LINE__;border-radius:__RADIUS__;padding:24px;margin-top:14px}
  .tab-pane.on{display:block}
  .cta{text-align:center;color:#fff;border-radius:28px;padding:58px 26px;margin:64px 0;
    background:linear-gradient(120deg,__ACC__,__ACC2__)}
  .cta p{opacity:.92}
  .form{max-width:560px;margin:34px auto;background:__CARD__;border:1px solid __LINE__;
    border-radius:__RADIUS__;padding:30px;text-align:left;box-shadow:0 10px 34px rgba(0,0,0,.08)}
  .form label{display:block;font-weight:600;margin:14px 0 6px}
  .form input,.form textarea,.search{width:100%;font:16px inherit;padding:13px 15px;border:1.5px solid __LINE__;
    border-radius:12px;background:__BG__;color:__FG__}
  .form input:focus,.form textarea:focus,.search:focus{outline:2px solid __ACC__;border-color:transparent}
  .form .row{display:flex;gap:10px} .form .row .btn{margin:0;white-space:nowrap}
  .form-ok{color:__ACC__;font-weight:700}
  .search{max-width:520px;margin:22px auto;display:block;border-radius:999px;padding:14px 22px}
  .modal{border:0;border-radius:24px;padding:36px;max-width:min(480px,92vw);background:__CARD__;color:__FG__;
    box-shadow:0 30px 80px rgba(0,0,0,.35);text-align:left}
  .modal::backdrop{background:rgba(10,8,20,.55);backdrop-filter:blur(4px)}
  .modal-x{position:absolute;top:14px;right:16px;background:none;border:0;font-size:19px;cursor:pointer;color:__MUTED__}
  .table-wrap{overflow:auto;margin:26px 0;border:1px solid __LINE__;border-radius:__RADIUS__}
  table{width:100%;border-collapse:collapse;background:__CARD__;text-align:left}
  th,td{padding:14px 18px;border-bottom:1px solid __LINE__}
  th{background:__ACC__18}
  .progress{max-width:640px;margin:18px auto;text-align:left}
  .progress-top{display:flex;justify-content:space-between;font-weight:600}
  .progress .bar{height:12px;background:__LINE__;border-radius:99px;overflow:hidden}
  .progress .bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,__ACC__,__ACC2__)}
  .countdown{display:flex;gap:14px;justify-content:center;margin:30px 0;flex-wrap:wrap}
  .countdown div{background:__CARD__;border:1px solid __LINE__;border-radius:16px;padding:16px 20px;min-width:92px;text-align:center}
  .countdown strong{display:block;font-size:36px} .countdown span{color:__MUTED__;font-size:13px}
  .socials{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:22px 0}
  .socials a{border:1.5px solid __LINE__;padding:9px 20px;border-radius:999px;text-decoration:none;font-weight:700;color:__FG__}
  .footer{margin-top:80px;padding:44px 10px 10px;border-top:1px solid __LINE__;text-align:center;color:__MUTED__}
  .footer strong{color:__FG__;font-size:21px}
  .footer-links{display:flex;gap:22px;justify-content:center;flex-wrap:wrap;margin:16px 0}
  .footer-links a{color:__MUTED__;text-decoration:none;font-weight:600}
  blockquote{border-left:5px solid __ACC__;margin:28px auto;padding:6px 22px;font-size:23px;max-width:760px;text-align:left}
  blockquote cite{display:block;font-size:16px;color:__MUTED__;margin-top:8px}
  pre{background:__CARD__;border:1px solid __LINE__;border-radius:14px;padding:18px;overflow:auto;text-align:left}
  code{background:__LINE__;border-radius:7px;padding:2px 8px;font-size:.92em}
  pre code{background:none;padding:0}
  ul,ol{font-size:18px;line-height:1.9;text-align:left;max-width:720px;margin:16px auto}
  .big{font-size:76px;line-height:1.2}
  .video{position:relative;padding-top:56.25%;margin:20px 0}
  .video iframe{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:__RADIUS__}
  hr{border:0;border-top:2px solid __LINE__;margin:40px 0}
  .space{height:26px}.big-space{height:72px}

  .label{font:600 12px ui-monospace,monospace;letter-spacing:.24em;text-transform:uppercase;color:__ACC__;margin:76px 0 12px;text-align:left}
  .band-head{text-align:left;max-width:860px;margin:14px 0 22px}
  .band-head h2{font-size:clamp(32px,5vw,54px);letter-spacing:-.03em;line-height:1.08;margin:0 0 14px}
  .band-head p{color:__MUTED__;font-size:20px;margin:0}
  .chips{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0;text-align:left}
  .chips span{border:1px solid __LINE__;border-radius:999px;padding:6px 15px;font:600 13px ui-monospace,monospace;color:__MUTED__;background:__CARD__}
  .terminal{background:#050805;border:1px solid #262626;border-radius:14px;text-align:left;overflow:hidden;margin:26px 0}
  .term-head{padding:11px 16px;border-bottom:1px solid #1e1e1e;color:#8a8a8a;font:12px ui-monospace,monospace;display:flex;gap:8px;align-items:center}
  .term-head i{width:10px;height:10px;border-radius:50%;background:#2e2e2e;display:inline-block}
  .terminal pre{background:none;border:0;margin:0;color:#d9ffd2;font:14px/1.75 ui-monospace,monospace}
  .dash{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:1px;background:__LINE__;border:1px solid __LINE__;border-radius:14px;overflow:hidden;margin:26px 0;text-align:left}
  .dash div{background:__CARD__;padding:22px}
  .dash strong{display:block;font-size:34px;letter-spacing:-.02em}
  .dash span{color:__MUTED__;font:600 11px ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase}
  .lightband{width:100vw;margin:80px calc(50% - 50vw);padding:76px max(22px,calc(50vw - 538px));background:#e9eee5;color:#101510;text-align:left}
  .lightband .card{background:#f5f8f2;border-color:#d3dccf;color:#101510}
  .lightband .card p,.lightband .muted,.lightband .small,.lightband .band-head p{color:#5a665a}
  .lightband blockquote{border-color:__ACC__;color:#101510;max-width:none;font-size:clamp(24px,3.4vw,36px);line-height:1.35}
  .lightband .logos{color:#101510;opacity:.6;justify-content:space-between}
  .numrow{display:grid;grid-template-columns:70px 1fr 1.25fr;gap:26px;padding:32px 0;border-top:1px solid __LINE__;text-align:left;align-items:start}
  .numrow b{font:600 15px ui-monospace,monospace;color:__ACC__}
  .numrow h3{font-size:25px;letter-spacing:-.02em}
  .numrow p{color:__MUTED__;margin:0}
  @media(max-width:720px){.numrow{grid-template-columns:42px 1fr}.numrow p{grid-column:2}}
  .bigcta{text-align:center;padding:96px 10px 26px}
  .bigcta h2{font-size:clamp(42px,6.5vw,68px);letter-spacing:-.035em;line-height:1.05;margin:0 0 16px}
  .bigcta p{color:__MUTED__;font-size:20px}
  .footcols{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:30px;text-align:left;margin:56px 0 24px;padding-top:44px;border-top:1px solid __LINE__}
  .footcols h4{font:600 11px ui-monospace,monospace;letter-spacing:.22em;text-transform:uppercase;color:__MUTED__;margin:0 0 14px}
  .footcols a{display:block;color:__FG__;text-decoration:none;padding:5px 0;font-size:15px;opacity:.85}
  .update-card{overflow:hidden;padding:0}
  .update-card .wave{height:118px;background:radial-gradient(420px 120px at 20% 120%,__ACC__cc,transparent),radial-gradient(420px 140px at 85% -20%,__ACC2__99,transparent),linear-gradient(120deg,#0a140a,#173d17)}
  .update-card .in{padding:22px}
  .dotart figcaption{font:600 11px ui-monospace,monospace;letter-spacing:.24em;text-transform:uppercase;color:__MUTED__;margin-top:8px}
  .reveal{opacity:0;transform:translateY(18px);transition:opacity .6s,transform .6s}
  .reveal.in{opacity:1;transform:none}
  .grid,.gallery{gap:__GAP__px}
  __KNOB_COLS__
  .row-flex{display:flex;gap:__GAP__px;flex-wrap:wrap;align-items:stretch;margin:22px 0;text-align:left}
  .row-flex>*{flex:1 1 240px}
  .col-flex{display:flex;flex-direction:column;gap:__GAP__px}
  .box{background:__CARD__;border:1px solid __LINE__;border-radius:__RADIUS__;padding:30px;margin:24px 0;text-align:left}
  __KNOB_HOVER__
  __KNOB_SHADOW__
  __KNOB_STICKY__
  __KNOB_ANIM__
  __CUSTOMCSS__
  __KNOB_PILL__
  __PLAIN__
  @media (prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none;transition:none}
    .banner-track,.dotart svg{animation:none}}
  @media (max-width:720px){
    .burger{display:block;margin-left:auto}
    .nav-links{display:none;position:absolute;top:64px;right:0;flex-direction:column;align-items:stretch;
      background:__CARD__;border:1px solid __LINE__;border-radius:18px;padding:16px;min-width:200px}
    .nav-links.open{display:flex}
    .hero{padding:38px 4px 28px}
  }'''
PAGE_JS = r'''
  document.querySelectorAll(".burger").forEach(b=>b.onclick=()=>b.nextElementSibling.classList.toggle("open"));
  document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>document.getElementById(b.dataset.open).showModal());
  document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
  document.querySelectorAll(".tabs").forEach(t=>{
    t.querySelectorAll(".tab-btn").forEach(btn=>btn.onclick=()=>{
      t.querySelectorAll(".tab-btn,.tab-pane").forEach(e=>e.classList.remove("on"));
      btn.classList.add("on"); t.querySelectorAll(".tab-pane")[+btn.dataset.tab].classList.add("on");
    });
  });
  document.querySelectorAll("[data-meow-form]").forEach(f=>f.onsubmit=e=>{
    e.preventDefault(); f.querySelector(".form-ok").hidden=false; f.reset();
  });
  document.querySelectorAll("[data-search]").forEach(inp=>inp.oninput=()=>{
    const q=inp.value.toLowerCase();
    document.querySelectorAll(".card").forEach(c=>c.style.display=c.textContent.toLowerCase().includes(q)?"":"none");
  });
  document.querySelectorAll("[data-countdown]").forEach(el=>{
    const end=new Date(el.dataset.countdown).getTime();
    const tick=()=>{let s=Math.max(0,(end-Date.now())/1000|0);
      el.querySelector("[data-d]").textContent=s/86400|0;
      el.querySelector("[data-h]").textContent=s/3600%24|0;
      el.querySelector("[data-m]").textContent=s/60%60|0;
      el.querySelector("[data-s]").textContent=s%60;};
    tick(); setInterval(tick,1000);
  });
  if("IntersectionObserver" in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in")}),{threshold:.08});
    document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
  } else document.querySelectorAll(".reveal").forEach(e=>e.classList.add("in"))'''


def _esc(s):
    return _html.escape(str(s), quote=True)


def _pretty(text):
    out = _esc(text)
    out = re.sub(r"~([^~]+)~", r'<span class="accent">\1</span>', out)
    out = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", out)
    out = re.sub(r"`([^`]+)`", r"<code>\1</code>", out)
    return out.replace("\\n", "<br>")


# glowing dot-art shapes, drawn from tiny characters like ascii art
def _seg(x, y, x1, y1, x2, y2):
    dx, dy = x2 - x1, y2 - y1
    t = max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)))
    return ((x - x1 - t * dx) ** 2 + (y - y1 - t * dy) ** 2) ** .5


def _in_shape(shape, x, y):
    import math
    if shape == "cube":
        v = [(0,-.92),(.8,-.46),(.8,.46),(0,.92),(-.8,.46),(-.8,-.46)]
        if any(_seg(x, y, *v[i], *v[(i+1) % 6]) < .13 for i in range(6)):
            return True
        return _seg(x,y,0,0,-.8,-.46) < .1 or _seg(x,y,0,0,.8,-.46) < .1 or _seg(x,y,0,0,0,.92) < .1
    if shape == "layers":
        return any(abs(x)/.92 + abs(y-cy)/.34 <= 1 for cy in (-.58, 0, .58))
    if shape == "paw":
        return any(((x-a)/c)**2 + ((y-b)/d)**2 <= 1 for a, b, c, d in
                   [(0,.42,.52,.42),(-.68,-.18,.2,.3),(-.25,-.56,.23,.32),(.25,-.56,.23,.32),(.68,-.18,.2,.3)])
    if shape == "blob":
        xx = x * (1 - .42 * max(0, -y)) + .12 * y
        return (xx/.74)**2 + (y/.94)**2 < 1
    if shape == "circle":
        return abs(math.hypot(x, y) - .72) < .16
    if shape == "heart":
        yy = -y * 1.15
        return (x*x+yy*yy-.72)**3 - x*x*yy**3 <= 0
    if shape == "star":
        return math.hypot(x, y) < .5 + .42 * abs(math.cos(2.5 * math.atan2(y, x)))
    if shape == "wave":
        return abs(y - .38 * math.sin(3 * x)) < .2
    return None


def _dot_art(shape, label=""):
    chars = ["\u2022", "*", "\u2726", "\u25cb", "Y"]
    out = ""
    for gy in range(22):
        for gx in range(22):
            x, y = (gx - 10.5) / 10.5, (gy - 10.5) / 10.5
            inside = _in_shape(shape, x, y)
            if inside is None:
                return None
            h = (gx * 73 + gy * 149 + len(shape) * 31) % 97
            if not inside or h % 17 == 0:
                continue
            out += (f'<text x="{14 + gx * 8:.0f}" y="{18 + gy * 8:.0f}" '
                    f'opacity="{.45 + (h % 55) / 100:.2f}">{chars[h % 5]}</text>')
    cap = f"<figcaption>{_esc(label)}</figcaption>" if label else ""
    return f'<figure class="dotart"><svg viewBox="0 0 200 200" role="img" aria-label="{shape} dot art">{out}</svg>{cap}</figure>'


def _url(u):
    u = (u or "").strip()
    if re.match(r"(https?://|mailto:|tel:|#|/|\.)", u, re.I):
        return _esc(u)
    return "#"


def _color(c):
    return c if re.match(r"^[#a-zA-Z0-9(),.%\s-]+$", c or "") else ""


def _link_bits(p):
    bits = p.split()
    url = bits.pop() if len(bits) > 1 else "#"
    return " ".join(bits) or url, url


def _compile_full(source):
    """MeowScript code in, full HTML page out. Returns (html, warnings)."""
    warnings = []
    title = "My MeowScript Page"
    desc = ""
    theme = dict(THEMES["light"])
    tpl = None
    bg = fg = accent = ""
    center = False
    font_name = ""
    dark_toggle = False
    # fine control knobs, all optional
    knob = dict(pill=False, gap=18, pad=0, width=0, radius="", cols=0, anim="fade", hover="lift",
                align="", custom_css="", gradient="", bg_image="", shadow="", sticky=True)
    stack = []
    pending = {"class": "", "id": ""}
    # full-stack spec: any app word turns the backend on by itself
    spec = {"title": "", "collections": [], "custom": {}, "backend": False}
    src_lines = [l.strip().lower() for l in str(source).splitlines()]
    wants_cart = any(l.startswith(w + "**") for l in src_lines for w in ("cart", "checkout", "shop"))

    def use_collection(name):
        spec["backend"] = True
        if name and name not in spec["collections"]:
            spec["collections"].append(name)
    body = []
    group = None

    grouped = ["card", "feature", "price", "stat", "review", "testimonial", "product", "team", "step", "tab", "faq", "gallery", "logos", "update"]
    classes = dict(card="grid", feature="grid", price="grid pricing", stat="stats", review="grid",
                   product="grid shop-grid", team="grid", step="grid steps", tab="tabs", faq="faq",
                   gallery="gallery", logos="logos", update="grid")

    def flush():
        nonlocal group
        if not group:
            return
        kind, items = group
        if kind == "tab":
            heads = "".join(f'<button class="tab-btn{" on" if i == 0 else ""}" data-tab="{i}">{_pretty(it[0])}</button>' for i, it in enumerate(items))
            panes = "".join(f'<div class="tab-pane{" on" if i == 0 else ""}"><p>{_pretty(it[1] if len(it) > 1 else "")}</p></div>' for i, it in enumerate(items))
            body.append(f'<div class="tabs reveal"><div class="tab-head">{heads}</div>{panes}</div>')
        else:
            body.append(f'<div class="{classes[kind]} reveal">{"".join(items)}</div>')
        group = None

    def add_group(kind, html):
        nonlocal group
        if kind == "testimonial":
            kind = "review"
        if not group or group[0] != kind:
            flush()
            group = (kind, [])
        group[1].append(html)

    def push(html):
        if pending["class"] or pending["id"]:
            id_attr = f' id="{_esc(pending["id"])}"' if pending["id"] else ""
            class_attr = f' class="{_esc(pending["class"])}"' if pending["class"] else ""
            html = f"<div{id_attr}{class_attr}>{html}</div>"
            pending["class"] = pending["id"] = ""
        body.append(html)

    for raw in str(source).splitlines():
        line = raw.strip()
        if not line or line.startswith("//"):
            continue
        m = re.match(r"^([a-zA-Z]+)\*\*([\s\S]*)\*\*$", line)
        if not m:
            warnings.append("skip: " + line)
            continue
        word, text = m.group(1).lower(), m.group(2).strip()
        parts = [p.strip() for p in text.split("|")]
        if word not in grouped:
            flush()
        p = lambda i: parts[i] if i < len(parts) else ""

        if word == "title":
            title = text
            spec["title"] = text
        elif word in ("desc", "description"):
            desc = text
        elif word == "template":
            tpl = TEMPLATES.get(text.lower())
            if tpl:
                theme = dict(THEMES[tpl["theme"]], **tpl)
                font_name = tpl["font"]
                if tpl.get("hero") == "center":
                    center = True
            else:
                warnings.append("unknown template: " + text + " (try modal, saas, landing, portfolio, shop, blog, restaurant, app)")
        elif word == "theme":
            theme.update(THEMES.get(text.lower(), {}))
        elif word == "bg":
            bg = _color(text)
        elif word == "color":
            fg = _color(text)
        elif word == "accent":
            accent = _color(text)
        elif word == "font":
            font_name = text.lower()
        elif word == "center":
            center = text.lower() != "no"
        elif word == "darkmode":
            dark_toggle = text.lower() != "no"

        elif word == "gap":
            knob["gap"] = max(0, min(120, int(text) if text.isdigit() else 18))
        elif word == "pad":
            knob["pad"] = max(0, min(200, int(text) if text.isdigit() else 0))
        elif word == "width":
            knob["width"] = max(320, min(1800, int(text) if text.isdigit() else 0))
        elif word == "radius":
            knob["radius"] = (text if text.isdigit() else "0") + "px"
        elif word in ("columns", "cols"):
            knob["cols"] = max(1, min(6, int(text) if text.isdigit() else 0))
        elif word in ("anim", "animation"):
            knob["anim"] = text.lower()
        elif word == "hover":
            knob["hover"] = text.lower()
        elif word == "align":
            knob["align"] = text.lower() if text.lower() in ("left", "center", "right") else ""
        elif word == "shadow":
            knob["shadow"] = text.lower()
        elif word == "sticky":
            knob["sticky"] = text.lower() != "no"
        elif word == "pill":
            knob["pill"] = text.lower() != "no"
        elif word == "gradient":
            knob["gradient"] = ",".join(c for c in (_color(x) for x in parts) if c)
        elif word == "bgimage":
            knob["bg_image"] = _url(text)
        elif word == "class":
            pending["class"] = re.sub(r"[^a-zA-Z0-9 _-]", "", text)
        elif word == "id":
            pending["id"] = re.sub(r"[^a-zA-Z0-9_-]", "", text)
        elif word in ("css", "style"):
            clean = re.sub(r"[<>]", "", text)
            clean = re.sub(r"@import[^;]+;?", "", clean, flags=re.I)
            clean = re.sub(r"expression\s*\([^)]*\)", "", clean, flags=re.I)
            knob["custom_css"] += "\n" + re.sub(r"javascript:", "", clean, flags=re.I)
        elif word == "row":
            stack.append("row"); push('<div class="row-flex">')
        elif word in ("col", "column"):
            stack.append("col"); push('<div class="col-flex">')
        elif word == "box":
            stack.append("box"); push('<div class="box">')
        elif word == "grid":
            stack.append("grid")
            n = max(1, min(6, int(text) if text.isdigit() else 3))
            push(f'<div class="grid" style="grid-template-columns:repeat({n},1fr)">')
        elif word == "end":
            if stack:
                body.append("</section>" if stack.pop() == "light" else "</div>")
            else:
                warnings.append("end** with nothing open")
        elif word == "nav":
            links = ""
            for item in parts[1:]:
                name, url = _link_bits(item)
                links += f'<a href="{_url(url)}">{_pretty(name)}</a>'
            logo, mark = parts[0], ""
            if logo[:1] in "◆▲●■":
                mark = '<span class="logo-mark" aria-hidden="true"></span>'
                logo = logo[1:].strip()
            push(f'<nav class="nav"><a class="logo" href="#">{mark}{_pretty(logo)}</a><button class="burger" aria-label="menu">☰</button><div class="nav-links">{links}</div></nav>')
        elif word in ("banner", "marquee"):
            extra = f' <a href="{_url(p(2))}">{_pretty(p(1))} →</a>' if p(1) else ""
            inner = _pretty(parts[0]) + extra
            push(f'<div class="banner"><div class="banner-track"><span>{inner}</span><span aria-hidden="true">{inner}</span></div></div>')
        elif word in ("dotart", "asciiart", "art"):
            shapes = [s.strip() for s in parts[0].split(",") if s.strip()]
            arts = [_dot_art(b[0].strip().lower(), b[1].strip() if len(b) > 1 else "")
                    for b in (s.split(":") for s in shapes)]
            if not shapes or None in arts:
                warnings.append("unknown shape in: " + text + " (try cube, layers, paw, blob, circle, heart, star, wave)")
            else:
                cap = f'<p class="small dotart-cap">{_pretty(p(1))}</p>' if p(1) else ""
                push(f'<div class="dotart-grid{" one" if len(arts) == 1 else ""} reveal">{"".join(arts)}</div>{cap}')
        elif word == "hero":
            sub = f'<p class="hero-sub">{_pretty(p(1))}</p>' if p(1) else ""
            b1 = f'<a class="btn" href="{_url(p(3))}">{_pretty(p(2))}</a>' if p(2) else ""
            b2 = f'<a class="btn ghost" href="{_url(p(5))}">{_pretty(p(4))}</a>' if p(4) else ""
            push(f'<section class="hero reveal"><h1>{_pretty(parts[0])}</h1>{sub}<div class="hero-btns">{b1}{b2}</div></section>')
        elif word == "badge":
            push(f'<div class="badge reveal">✦ {_pretty(text)}</div>')
        elif word == "section":
            sub = f"<p>{_pretty(p(1))}</p>" if p(1) else ""
            push(f'<div class="section-head reveal"><h2>{_pretty(parts[0])}</h2>{sub}</div>')
        elif word == "heading":
            push(f'<h1 class="reveal">{_pretty(text)}</h1>')
        elif word == "sub":
            push(f'<h2 class="reveal">{_pretty(text)}</h2>')
        elif word == "text":
            push(f'<p class="reveal">{_pretty(text)}</p>')
        elif word == "bold":
            push(f'<p class="reveal"><strong>{_pretty(text)}</strong></p>')
        elif word == "small":
            push(f'<p class="small">{_pretty(text)}</p>')
        elif word == "quote":
            cite = f"<cite>— {_pretty(p(1))}</cite>" if p(1) else ""
            push(f'<blockquote class="reveal">{_pretty(parts[0])}{cite}</blockquote>')
        elif word == "code":
            push(f'<pre class="reveal">{_esc(text.replace(chr(92)+"n", chr(10)))}</pre>')
        elif word == "emoji":
            push(f'<div class="big">{_esc(text)}</div>')
        elif word == "list":
            items = "".join(f"<li>{_pretty(i.strip())}</li>" for i in text.split(","))
            push(f'<ul class="reveal">{items}</ul>')
        elif word == "numbered":
            items = "".join(f"<li>{_pretty(i.strip())}</li>" for i in text.split(","))
            push(f'<ol class="reveal">{items}</ol>')
        elif word in ("button", "ghost"):
            style = " " + p(2).lower() if p(2).lower() in ("white", "dark") else " ghost" if word == "ghost" else ""
            push(f'<a class="btn{style} reveal" href="{_url(p(1))}">{_pretty(parts[0])}</a>')
        elif word == "link":
            push(f'<p><a href="{_url(p(1))}">{_pretty(parts[0])}</a></p>')
        elif word == "image":
            push(f'<img class="reveal" src="{_url(parts[0])}" alt="{_esc(p(1))}" loading="lazy">')
        elif word == "line":
            push("<hr>")
        elif word == "space":
            push(f'<div class="space {"big-space" if text == "big" else ""}"></div>')

        elif word in ("card", "feature"):
            link = ""
            if p(2):
                link = f'<a href="{_url(p(3) or p(2))}">{_pretty(p(2) if p(3) else "Learn more")} →</a>'
            add_group(word, f'<div class="card"><h3>{_pretty(parts[0])}</h3><p>{_pretty(p(1))}</p>{link}</div>')
        elif word == "price":
            hot = bool(re.search(r"⭐|popular", parts[0], re.I))
            feats = "".join(f"<li>{_pretty(f.strip())}</li>" for f in p(2).split(",") if f.strip())
            btn = f'<a class="btn" href="{_url(p(4))}">{_pretty(p(3))}</a>' if p(3) else ""
            pop = '<div class="pop">Most popular</div>' if hot else ""
            add_group("price", f'<div class="card price-card{" hot" if hot else ""}">{pop}<h3>{_pretty(parts[0].replace("⭐", "").strip())}</h3><div class="price">{_pretty(p(1))}</div><ul class="ticks">{feats}</ul>{btn}</div>')
        elif word == "stat":
            add_group("stat", f'<div class="stat"><strong>{_pretty(parts[0])}</strong><span>{_pretty(p(1))}</span></div>')
        elif word in ("review", "testimonial"):
            role = f'<span class="muted"> · {_pretty(p(2))}</span>' if p(2) else ""
            add_group("review", f'<div class="card review"><div class="stars">★★★★★</div><p>“{_pretty(parts[0])}”</p><strong>{_pretty(p(1))}</strong>{role}</div>')
        elif word == "product":
            pic = f'<img src="{_url(p(2))}" alt="{_esc(parts[0])}" loading="lazy">' if p(2) else '<div class="product-emoji">🛍️</div>'
            price_num = re.sub(r"[^0-9.]", "", p(1))
            buy = (f'<button class="btn small-btn" data-add-cart="{_esc(parts[0])}" data-price="{price_num}">Add to cart 🛒</button>' if wants_cart else f'<a class="btn small-btn" href="{_url(p(3))}">Buy now</a>' if p(3) else "")
            add_group("product", f'<div class="card product">{pic}<h3>{_pretty(parts[0])}</h3><div class="price">{_pretty(p(1))}</div>{buy}</div>')
        elif word == "team":
            if re.match(r"https?:", p(2)):
                pic = f'<img class="avatar" src="{_url(p(2))}" alt="">'
            else:
                pic = f'<div class="avatar emoji-avatar">{_esc(p(2) or "😊")}</div>'
            add_group("team", f'<div class="card person">{pic}<h3>{_pretty(parts[0])}</h3><p class="muted">{_pretty(p(1))}</p></div>')
        elif word == "step":
            add_group("step", f'<div class="card step"><h3>{_pretty(parts[0])}</h3><p>{_pretty(p(1))}</p></div>')
        elif word == "tab":
            add_group("tab", parts)
        elif word == "faq":
            add_group("faq", f"<details><summary>{_pretty(parts[0])}</summary><p>{_pretty(p(1))}</p></details>")
        elif word == "gallery":
            cap = f"<figcaption>{_pretty(p(1))}</figcaption>" if p(1) else ""
            add_group("gallery", f'<figure><img src="{_url(parts[0])}" alt="{_esc(p(1))}" loading="lazy">{cap}</figure>')
        elif word == "logos":
            add_group("logos", "".join(f"<span>{_pretty(n.strip())}</span>" for n in text.split(",")))

        elif word in ("label", "kicker"):
            push(f'<div class="label reveal">{_pretty(text)}</div>')
        elif word == "band":
            sub = f"<p>{_pretty(p(1))}</p>" if p(1) else ""
            push(f'<div class="band-head reveal"><h2>{_pretty(p(0))}</h2>{sub}</div>')
        elif word == "chips":
            push('<div class="chips reveal">' + "".join(
                f"<span>{_pretty(c.strip())}</span>" for c in text.split(",")) + "</div>")
        elif word == "terminal":
            push(f'<div class="terminal reveal"><div class="term-head"><i></i><i></i><i></i>'
                 f'<span>{_pretty(p(0) or "terminal")}</span></div>'
                 f'<pre>{_esc(p(1).replace(chr(92) + "n", chr(10)))}</pre></div>')
        elif word in ("dash", "dashboard"):
            cells = []
            for c in text.split(","):
                b = c.strip().split()
                v = b.pop() if b else ""
                cells.append(f"<div><strong>{_pretty(v)}</strong><span>{_pretty(' '.join(b))}</span></div>")
            push(f'<div class="dash reveal">{"".join(cells)}</div>')
        elif word in ("light", "lightband"):
            stack.append("light")
            push('<section class="lightband">')
        elif word == "numrow":
            push(f'<div class="numrow reveal"><b>{_pretty(p(0))}</b><h3>{_pretty(p(1))}</h3><p>{_pretty(p(2))}</p></div>')
        elif word == "update":
            add_group("update", f'<div class="card update-card"><div class="wave"></div><div class="in">'
                                f'<p class="small">{_pretty(p(0))}</p><h3>{_pretty(p(1))}</h3><p>{_pretty(p(2))}</p></div></div>')
        elif word == "bigcta":
            sub = f"<p>{_pretty(p(1))}</p>" if p(1) else ""
            b1 = f'<a class="btn white" href="{_url(p(3))}">{_pretty(p(2))}</a>' if p(2) else ""
            b2 = f'<a class="btn dark" href="{_url(p(5))}">{_pretty(p(4))}</a>' if p(4) else ""
            push(f'<section class="bigcta reveal"><h2>{_pretty(p(0))}</h2>{sub}'
                 f'<div class="hero-btns" style="justify-content:center">{b1}{b2}</div></section>')
        elif word == "footcols":
            cols = []
            for c in [c.strip() for c in text.split(";") if c.strip()]:
                bits = c.split(":")
                links = []
                for l in (bits[1] if len(bits) > 1 else "").split(","):
                    name, url = _link_bits(l.strip())
                    links.append(f'<a href="{_url(url)}">{_pretty(name)}</a>')
                cols.append(f'<div><h4>{_pretty(bits[0].strip())}</h4>{"".join(links)}</div>')
            push(f'<div class="footcols reveal">{"".join(cols)}</div>')
        elif word == "cta":
            sub = f"<p>{_pretty(p(1))}</p>" if p(1) else ""
            btn = f'<a class="btn light" href="{_url(p(3))}">{_pretty(p(2))}</a>' if p(2) else ""
            push(f'<section class="cta reveal"><h2>{_pretty(parts[0])}</h2>{sub}{btn}</section>')
        elif word == "form":
            fields = [f.strip() for f in (p(1) or "Name, Email, Message").split(",") if f.strip()]
            inputs = ""
            for f in fields:
                if re.search(r"message|msg", f, re.I):
                    inputs += f'<label>{_esc(f)}<textarea name="{_esc(f)}" rows="4" required></textarea></label>'
                else:
                    kind = "email" if "email" in f.lower() else "tel" if re.search(r"phone|tel", f, re.I) else "text"
                    inputs += f'<label>{_esc(f)}<input name="{_esc(f)}" type="{kind}" required></label>'
            use_collection("submissions")
            push(f'<form class="form reveal" data-meow-form="{_esc(parts[0] or "Contact us")}"><h3>{_pretty(parts[0] or "Contact us")}</h3>{inputs}<button class="btn" type="submit">{_pretty(p(2) or "Send")}</button><p class="form-ok" hidden>Thanks! We got your message 🎉</p></form>')
        elif word == "newsletter":
            sub = f"<p>{_pretty(p(1))}</p>" if p(1) else ""
            use_collection("submissions")
            push(f'<form class="form newsletter reveal" data-meow-form="newsletter"><h3>{_pretty(parts[0] or "Join our newsletter")}</h3>{sub}<div class="row"><input type="email" placeholder="you@email.com" required><button class="btn" type="submit">{_pretty(p(2) or "Join")}</button></div><p class="form-ok" hidden>You are in 🎉</p></form>')
        elif word in ("modal", "popup"):
            h = 7
            for ch in text:
                h = (h * 31 + ord(ch)) & 0xFFFFFFFF
                if h >= 0x80000000:
                    h -= 0x100000000
            mid = "m" + str(abs(h))
            btn = f'<a class="btn" href="{_url(p(4))}">{_pretty(p(3))}</a>' if p(3) else ""
            push(f'<button class="btn reveal" data-open="{mid}">{_pretty(parts[0])}</button><dialog id="{mid}" class="modal"><button class="modal-x" data-close aria-label="close">✕</button><h3>{_pretty(p(1))}</h3><p>{_pretty(p(2))}</p>{btn}</dialog>')
        elif word == "table":
            rows = [[c.strip() for c in r.split(",")] for r in text.split(";")]
            head = "".join(f"<th>{_pretty(c)}</th>" for c in rows[0])
            rest = "".join("<tr>" + "".join(f"<td>{_pretty(c)}</td>" for c in r) + "</tr>" for r in rows[1:])
            push(f'<div class="table-wrap reveal"><table><tr>{head}</tr>{rest}</table></div>')
        elif word == "progress":
            try:
                n = max(0, min(100, int(float(p(1) or 0))))
            except ValueError:
                n = 0
            push(f'<div class="progress reveal"><div class="progress-top"><span>{_pretty(parts[0])}</span><span>{n}%</span></div><div class="bar"><i style="width:{n}%"></i></div></div>')
        elif word == "countdown":
            push(f'<div class="countdown reveal" data-countdown="{_esc(text)}"><div><strong data-d>0</strong><span>days</span></div><div><strong data-h>0</strong><span>hours</span></div><div><strong data-m>0</strong><span>mins</span></div><div><strong data-s>0</strong><span>secs</span></div></div>')
        elif word == "search":
            push(f'<input class="search reveal" type="search" placeholder="{_esc(text or "Search...")}" data-search>')
        elif word == "socials":
            links = ""
            for item in text.split(","):
                name, url = _link_bits(item.strip())
                links += f'<a href="{_url(url)}">{_pretty(name)}</a>'
            push(f'<div class="socials reveal">{links}</div>')
        elif word == "footer":
            links = ""
            for item in parts[2:]:
                name, url = _link_bits(item)
                links += f'<a href="{_url(url)}">{_pretty(name)}</a>'
            sub = f"<p>{_pretty(p(1))}</p>" if p(1) else ""
            year = datetime.date.today().year
            push(f'<footer class="footer"><strong>{_pretty(parts[0])}</strong>{sub}<div class="footer-links">{links}</div><small>© {year} {_pretty(parts[0])} · Made with MeowScript</small></footer>')
        elif word == "video":
            yt = re.search(r"(?:youtube\.com/watch\?v=|youtu\.be/)([\w-]{6,})", text)
            if yt:
                push(f'<div class="video reveal"><iframe src="https://www.youtube.com/embed/{yt.group(1)}" allowfullscreen loading="lazy"></iframe></div>')
            else:
                push(f'<video class="reveal" controls src="{_url(text)}"></video>')
        elif word in ("backend", "server"):
            spec["backend"] = True
        elif word in ("auth", "login", "signup"):
            spec["backend"] = True
            push('<div class="meow-app reveal" data-meow-auth><form class="form"><div class="auth-tabs"><button type="button" class="tab-btn on" data-auth-mode="signup">Sign up</button><button type="button" class="tab-btn" data-auth-mode="login">Log in</button></div><h3 data-auth-title>Create your account</h3><label>Your name<input name="name" type="text" placeholder="Sam"></label><label>Email<input name="email" type="email" required placeholder="you@email.com"></label><label>Password<input name="password" type="password" required minlength="4" placeholder="••••••••"></label><button class="btn" type="submit">Go 🚀</button></form><div class="meow-who form" hidden></div></div>')
        elif word == "profile":
            spec["backend"] = True
            push('<p class="reveal" data-meow-profile>👤 Not logged in yet</p>')
        elif word in ("database", "db", "api"):
            name = re.sub(r"[^a-z0-9_]", "", (parts[0] or "items").lower())
            if p(1) and "," not in p(1):
                spec["custom"][name] = p(1)
            use_collection(name)
            if word == "api":
                extra = f', or action custom name <code>{_esc(name)}</code>' if spec["custom"].get(name) else ""
                push(f'<p class="small">API ready: <code>POST /api/meow</code> with action list/create and collection <code>{_esc(name)}</code>{extra}</p>')
        elif word in ("crud", "posts", "feed", "todo", "comments", "notes"):
            preset = {"posts": ("posts", "title,text", "Write a post"), "feed": ("posts", "title,text", "Share something"),
                      "todo": ("todos", "task", "Add a task"), "comments": ("comments", "name,text", "Leave a comment"),
                      "notes": ("notes", "title,text", "New note")}.get(word)
            if word == "crud":
                col = re.sub(r"[^a-z0-9_]", "", (parts[0] or "items").lower())
                fields = ",".join(s.strip() for s in (p(1) or "title,text").split(","))
                label = "Add to " + col
            else:
                col, fields, label = preset
            use_collection(col)
            inputs = ""
            for f in fields.split(","):
                if re.search(r"text|body|desc", f, re.I):
                    inputs += f'<label>{_esc(f)}<textarea name="{_esc(f)}" rows="3" required></textarea></label>'
                else:
                    inputs += f'<label>{_esc(f)}<input name="{_esc(f)}" type="text" required></label>'
            push(f'<div class="meow-app reveal" data-meow-list="{_esc(col)}" data-fields="{_esc(fields)}"><form class="form"><h3>{_esc(label)}</h3>{inputs}<button class="btn" type="submit">Save</button></form><input class="search" type="search" placeholder="Search..." data-meow-filter><div class="meow-items"></div></div>')
        elif word in ("chat", "realtime"):
            room = re.sub(r"[^a-z0-9_]", "", (parts[0] or "general").lower()) or "general"
            spec["backend"] = True
            push(f'<div class="meow-app reveal" data-meow-chat="{_esc(room)}"><h3>💬 {_esc(p(1) or room)}</h3><div class="meow-chat-log"></div><form class="meow-chat-form"><input name="text" type="text" placeholder="Type a message..." autocomplete="off"><button class="btn" type="submit">Send</button></form></div>')
        elif word in ("cart", "shop", "checkout"):
            use_collection("orders")
            push('<div class="meow-app reveal" data-meow-cart><h3>🛒 Your cart (<span data-cart-count>0</span>)</h3><div class="meow-cart-rows"></div><div class="meow-cart-total">Total: ₹0</div><form class="form" data-meow-checkout><h3>Checkout</h3><label>Your name<input name="name" required></label><label>Phone<input name="phone" type="tel" required></label><label>Address<textarea name="address" rows="2" required></textarea></label><button class="btn" type="submit">Place order</button><p class="small">Pay when it arrives, or connect a payment gateway later.</p></form></div>')
        elif word == "pay":
            use_collection("orders")
            push(f'<button class="btn reveal" data-meow-pay="{_esc(p(1) or "order")}" data-price="{_esc(p(0))}">Pay {_pretty(p(0))}{" · " + _pretty(p(1)) if p(1) else ""}</button>')
        elif word in ("upload", "photos"):
            use_collection("uploads")
            head = p(0) if p(0) and p(0) != "yes" else "Upload a photo"
            push(f'<div class="meow-app reveal" data-meow-upload><form class="form"><h3>📸 {_esc(head)}</h3><label>Pick a photo<input type="file" accept="image/*"></label><p class="small">Under 900KB, saved to your backend.</p></form><div class="meow-items meow-upload-grid"></div></div>')
        elif word in ("poll", "vote"):
            use_collection("polls")
            opts = [s.strip() for s in (p(1) or "Yes, No").split(",") if s.strip()]
            buttons = "".join(f'<button class="btn ghost" data-vote="{_esc(o)}">{_pretty(o)}</button>' for o in opts)
            push(f'<div class="meow-app reveal" data-meow-poll="{_esc(parts[0] or "poll")}" data-options="{_esc(",".join(opts))}"><h3>🗳️ {_pretty(parts[0] or "Poll")}</h3><div>{buttons}</div><div class="meow-poll-results"></div></div>')
        elif word in ("booking", "book"):
            use_collection("bookings")
            head = p(0) if p(0) and p(0) != "yes" else "Book now"
            push(f'<form class="form reveal" data-meow-form="booking" data-collection="bookings"><h3>📅 {_pretty(head)}</h3><label>Your name<input name="name" required></label><label>Phone<input name="phone" type="tel" required></label><label>Date<input name="date" type="date" required></label><label>Time<input name="time" type="time"></label><label>Note<textarea name="note" rows="2"></textarea></label><button class="btn" type="submit">Book it</button><p class="form-ok" hidden>Booked 🎉 See you soon.</p></form>')
        elif word in ("admin", "dashboard"):
            spec["backend"] = True
            push('<div class="meow-app reveal" data-meow-admin><form class="form"><h3>🛠️ Admin</h3><label>Admin key<input name="key" type="password" placeholder="MEOW_ADMIN key, blank in demo"></label><button class="btn" type="submit">Show my data</button></form><div class="meow-admin-out"></div></div>')
        elif word in ("likes", "like"):
            use_collection("likes")
            push('<button class="btn ghost meow-like reveal" data-meow-like>❤️ <span>0</span></button>')
        elif word in ("live", "visitors"):
            use_collection("hits")
            push('<p class="reveal">👀 <strong data-meow-live>...</strong> visits so far</p>')
        elif word in ("bot", "assistant"):
            greet = p(0) if p(0) and p(0) != "yes" else "Hi! Ask me anything."
            push(f'<div class="meow-app reveal" data-meow-bot="{_esc(greet)}" data-rules="{_esc(p(1))}"><h3>🤖 Help bot</h3><div class="meow-chat-log"></div><form class="meow-chat-form"><input name="text" type="text" placeholder="Ask something..." autocomplete="off"><button class="btn" type="submit">Ask</button></form></div>')
        elif word == "map":
            from urllib.parse import quote
            push(f'<iframe class="map-embed reveal" loading="lazy" title="map" src="https://maps.google.com/maps?q={quote(text)}&output=embed"></iframe>')
        elif word == "livesearch":
            col = re.sub(r"[^a-z0-9_]", "", (parts[0] or "posts").lower())
            use_collection(col)
            push(f'<div class="meow-app reveal" data-meow-list="{_esc(col)}" data-fields="title,text" data-live><input class="search" type="search" placeholder="Search {_esc(col)}..." data-meow-filter><div class="meow-items"></div></div>')
        else:
            warnings.append("unknown word: " + word)
    flush()
    while stack:
        body.append("</section>" if stack.pop() == "light" else "</div>")

    page_bg, page_fg = bg or theme["bg"], fg or theme["fg"]
    acc = accent or theme["accent"]
    acc2 = theme.get("accent2") or acc
    radius = knob["radius"] or (tpl or {}).get("radius", "18px")
    font = FONTS.get(font_name, ("system-ui", ""))
    wide = f"{knob['width']}px" if knob["width"] else "820px" if tpl and tpl.get("narrow") else "1120px"
    halign = "left" if tpl and tpl.get("hero") == "left" else "center"

    css = CSS
    grid = ""
    if tpl and tpl.get("grid"):
        grid = ("body{background-image:linear-gradient(%s 1px,transparent 1px),"
                "linear-gradient(90deg,%s 1px,transparent 1px);background-size:44px 44px}"
                % (theme["line"], theme["line"]))
    glow = ""
    if tpl and tpl.get("glow"):
        glow = "body{background:radial-gradient(900px 500px at 50%% -10%%,%s55,transparent),%s}" % (acc, _esc(page_bg))
    for token, value in [
        ("__GRID__", grid), ("__GLOW__", glow),
        ("__BG__", _esc(page_bg)), ("__FG__", _esc(page_fg)),
        ("__FONT__", font[0]), ("__WIDE__", wide),
        ("__CENTER__", "text-align:center;" if center else ""),
        ("__HALIGN__", halign),
        ("__HMARGIN__", "margin:0 auto;" if halign == "center" else ""),
        ("__HJUST__", "justify-content:center;" if halign == "center" else ""),
        ("__CARD__", theme["card"]), ("__LINE__", theme["line"]),
        ("__MUTED__", theme["muted"]), ("__RADIUS__", radius),
        ("__ACC2__", acc2), ("__ACC__", acc),
    ]:
        css = css.replace(token, value)

    plain_css = ""
    if tpl and tpl.get("plain"):
        plain_css = f"""
  body{{background:#000}}
  .banner{{background:{acc};color:#000}}
  .banner a{{color:#000;text-decoration:underline}}
  .nav{{top:0;margin:0 calc(50% - 50vw) 8px;padding:17px max(22px,calc(50vw - 538px));border:0;
    border-bottom:1px solid #1f1f1f;border-radius:0;background:rgba(0,0,0,.94)}}
  .logo{{font-size:27px;letter-spacing:-.02em}}
  .nav-links a:last-child{{background:#fff;color:#000}}
  .burger{{font-size:26px}}
  .hero{{padding:76px 8px 30px}}
  .hero h1{{background:none;color:#fff;font-weight:650;letter-spacing:-.035em;
    font-size:clamp(44px,7.5vw,78px);line-height:1.08}}
  .hero h1 .accent{{color:{acc}}}
  .hero-sub{{color:#c7c7c7;max-width:790px;font-size:clamp(19px,2.6vw,23px);line-height:1.45}}
  .hero-btns .btn{{background:#fff;color:#000;box-shadow:none;padding:16px 36px;font-weight:600}}
  .hero-btns .btn.ghost,.hero-btns .btn.dark{{background:#161616;color:#fff;border:1px solid #333}}
  .logos{{justify-content:space-between;color:#e5e5e5;opacity:.55;font-size:27px;margin:54px 6px 12px}}
  .logos span:nth-child(2){{font-family:Georgia,serif;font-weight:500;letter-spacing:.16em}}
  .logos span:nth-child(3){{font-size:19px;letter-spacing:.2em}}
  .card{{background:#070907}}
  @media (max-width:720px){{.nav-links{{top:70px;right:16px}}.logos{{font-size:19px;gap:16px}}
    .logos span:nth-child(3){{font-size:14px}}.dotart-grid{{gap:6px}}.hero{{padding-top:52px}}}}"""
    knob_css = {
        "__KNOB_GRADIENT__": ("body{background:linear-gradient(135deg," + knob["gradient"] + ")}") if knob["gradient"] else "",
        "__KNOB_BGIMAGE__": f"body{{background-image:url({knob['bg_image']});background-size:cover;background-attachment:fixed}}" if knob["bg_image"] and knob["bg_image"] != "#" else "",
        "__KNOB_COLS__": (f".grid{{grid-template-columns:repeat({knob['cols']},1fr)}} "
                          "@media(max-width:900px){.grid{grid-template-columns:repeat(2,1fr)}} "
                          "@media(max-width:560px){.grid{grid-template-columns:1fr}}") if knob["cols"] else "",
        "__KNOB_HOVER__": { "none": ".card:hover{transform:none}",
                            "zoom": ".card:hover{transform:scale(1.04)}",
                            "glow": f".card:hover{{transform:none;box-shadow:0 0 0 2px {acc},0 18px 44px {acc}55}}" }.get(knob["hover"], ""),
        "__KNOB_SHADOW__": { "none": ".card,.form{box-shadow:none}",
                             "big": ".card{box-shadow:0 28px 60px rgba(0,0,0,.22)}" }.get(knob["shadow"], ""),
        "__KNOB_STICKY__": "" if knob["sticky"] else ".nav{position:static}",
        "__KNOB_ANIM__": { "none": ".reveal{opacity:1;transform:none;transition:none}",
                           "slide": ".reveal{transform:translateX(-34px)}",
                           "zoom": ".reveal{transform:scale(.92)}",
                           "bounce": ".reveal{transform:translateY(34px)} .reveal.in{transition:opacity .6s,transform .7s cubic-bezier(.2,1.6,.4,1)}" }.get(knob["anim"], ""),
        "__CUSTOMCSS__": (APP_CSS if spec["backend"] else "") + knob["custom_css"],
        "__KNOB_PILL__": ".btn{border-radius:999px;padding:15px 34px;font-weight:600}" if knob["pill"] or (tpl or {}).get("pill") else "",
        "__PLAIN__": plain_css,
        "__GAP__": str(knob["gap"]),
        "__PAD__": f"padding-top:{knob['pad']}px;" if knob["pad"] else "",
        "__ALIGN__": f"text-align:{knob['align']};" if knob["align"] else "",
    }
    for token, value in knob_css.items():
        css = css.replace(token, value)

    meta = ""
    if desc:
        meta = (f'<meta name="description" content="{_esc(desc)}">\n'
                f'<meta property="og:title" content="{_esc(title)}">\n'
                f'<meta property="og:description" content="{_esc(desc)}">')
    font_link = ""
    if font[1]:
        font_link = f'<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="{font[1]}" rel="stylesheet">'
    toggle = ""
    if dark_toggle:
        toggle = """<button class="btn ghost" onclick="document.body.style.filter=document.body.style.filter?'':'invert(1) hue-rotate(180deg)'">🌙 Dark / Light</button>"""

    app_script = f"<script>{APP_RUNTIME}</script>" if spec["backend"] else ""
    spec["title"] = title
    page = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{_esc(title)}</title>
{meta}
{font_link}
<style>{css}</style>
</head>
<body>
<main>
{toggle}
{chr(10).join(body)}
</main>
<script>{PAGE_JS}</script>
{app_script}
</body>
</html>"""
    return page, warnings, spec


def compile(source):
    """MeowScript code in, full HTML page out. Returns (html, warnings)."""
    page, warnings, _spec = _compile_full(source)
    return page, warnings


def build_app(source):
    """One .meow file in, a whole full-stack app out.

    Returns (files, warnings) where files maps paths like
    "index.html" and "api/meow.js" to their contents.
    """
    import json as _json
    page, warnings, spec = _compile_full(source)
    files = {"index.html": page}
    if spec["backend"]:
        files["api/meow.js"] = BACKEND_JS.replace("__MEOW_SPEC__", _json.dumps(spec))
        files["vercel.json"] = _json.dumps({"cleanUrls": True}, indent=2)
        files["README-app.md"] = (
            "# " + spec["title"] + "\n\nMade with MeowScript. Deploy this folder on Vercel "
            "and the backend at /api/meow just works.\nSet MEOW_ADMIN in your host settings "
            "to use the admin dashboard.\nServerless data can reset on cold starts; "
            "run meow serve page.meow for a real SQLite database.\n")
    return files, warnings
