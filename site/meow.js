// MeowScript turns easy lines into a pro web page
// one line looks like this: heading**Hello World!**
// pick a look first: template**saas**

const themes = {
  light: { bg: "#fff8f0", fg: "#23202b", accent: "#7c4dff", accent2: "#ff8fab", card: "#ffffff", muted: "#6b6478", line: "#eadff2" },
  dark: { bg: "#12101a", fg: "#f5f1ff", accent: "#a78bfa", accent2: "#f472b6", card: "#1e1a2e", muted: "#a79fc0", line: "#2e2847" },
  pink: { bg: "#fff0f6", fg: "#3d1230", accent: "#e64980", accent2: "#9775fa", card: "#ffffff", muted: "#8a5a74", line: "#f6d3e3" },
  blue: { bg: "#eef6ff", fg: "#102a43", accent: "#1971c2", accent2: "#22b8cf", card: "#ffffff", muted: "#5a728c", line: "#d3e6f7" },
  green: { bg: "#eefbf3", fg: "#123524", accent: "#2b8a3e", accent2: "#94d82d", card: "#ffffff", muted: "#5c7a68", line: "#d2efdc" },
  sunset: { bg: "#fff4e6", fg: "#3d2200", accent: "#e8590c", accent2: "#f08c00", card: "#fffaf2", muted: "#8c6a4a", line: "#f3ddc2" }
};

// a template is a full pro look in one word
const templates = {
  modal: { theme: "dark", bg: "#000000", fg: "#ffffff", accent: "#7bf36a", accent2: "#4ade80", card: "#0b0f0b", muted: "#b8b8b8", line: "#232323", font: "inter", radius: "16px", hero: "center", plain: true, pill: true },
  saas: { theme: "light", bg: "#f7f8ff", fg: "#14142b", accent: "#5b5bd6", accent2: "#00b8d9", card: "#ffffff", muted: "#5d5d7a", line: "#e3e4f5", font: "inter", radius: "18px", hero: "center" },
  landing: { theme: "dark", bg: "#0d0b1e", fg: "#f4f2ff", accent: "#8b5cf6", accent2: "#ec4899", card: "#1b1736", muted: "#b3abd6", line: "#2d2760", font: "poppins", radius: "22px", hero: "center", glow: true },
  portfolio: { theme: "dark", bg: "#0e0e10", fg: "#f2f2f0", accent: "#f5c518", accent2: "#ff6b35", card: "#17171a", muted: "#a3a3a0", line: "#26262a", font: "space", radius: "14px", hero: "left" },
  shop: { theme: "sunset", bg: "#fffaf4", fg: "#2b1a12", accent: "#e8590c", accent2: "#f59f00", card: "#ffffff", muted: "#8a6f5c", line: "#f1e0cf", font: "poppins", radius: "20px", hero: "center" },
  blog: { theme: "light", bg: "#fdfbf7", fg: "#26221c", accent: "#b3541e", accent2: "#e0a458", card: "#ffffff", muted: "#7a7264", line: "#ece4d4", font: "serif", radius: "12px", hero: "left", narrow: true },
  restaurant: { theme: "dark", bg: "#160f0a", fg: "#f7ead9", accent: "#d4a24e", accent2: "#b3541e", card: "#221610", muted: "#c2a98c", line: "#3a2718", font: "serif", radius: "16px", hero: "center" },
  app: { theme: "blue", bg: "#f2f7ff", fg: "#0b1f3a", accent: "#2563eb", accent2: "#06b6d4", card: "#ffffff", muted: "#5b7290", line: "#dbeafe", font: "inter", radius: "26px", hero: "center" }
};

const fonts = {
  inter: ["Inter", "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap"],
  poppins: ["Poppins", "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap"],
  space: ["'Space Grotesk'", "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap"],
  serif: ["Georgia", ""],
  round: ["'Nunito'", "https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&display=swap"]
};

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// *word* italic, `word` code, ~word~ accent colour, \n new line
function pretty(s) {
  return esc(s)
    .replace(/~([^~]+)~/g, '<span class="accent">$1</span>')
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\\n/g, "<br>");
}

// glowing dot-art shapes, drawn from tiny characters like ascii art
function segDist(x, y, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - x1 - t * dx, y - y1 - t * dy);
}
function inShape(shape, x, y) {
  if (shape === "cube") {
    const v = [[0,-.92],[.8,-.46],[.8,.46],[0,.92],[-.8,.46],[-.8,-.46]];
    for (let i = 0; i < 6; i++) if (segDist(x, y, v[i][0], v[i][1], v[(i+1)%6][0], v[(i+1)%6][1]) < .13) return true;
    return segDist(x,y,0,0,-.8,-.46) < .1 || segDist(x,y,0,0,.8,-.46) < .1 || segDist(x,y,0,0,0,.92) < .1;
  }
  if (shape === "layers") return [-.58, 0, .58].some(cy => Math.abs(x)/.92 + Math.abs(y-cy)/.34 <= 1);
  if (shape === "paw") return [[0,.42,.52,.42],[-.68,-.18,.2,.3],[-.25,-.56,.23,.32],[.25,-.56,.23,.32],[.68,-.18,.2,.3]]
    .some(e => ((x-e[0])/e[2])**2 + ((y-e[1])/e[3])**2 <= 1);
  if (shape === "blob") {
    const xx = x * (1 - .42 * Math.max(0, -y)) + .12 * y;
    return (xx/.74)**2 + (y/.94)**2 < 1;
  }
  if (shape === "circle") return Math.abs(Math.hypot(x, y) - .72) < .16;
  if (shape === "heart") { const yy = -y * 1.15; return (x*x+yy*yy-.72)**3 - x*x*yy**3 <= 0; }
  if (shape === "star") {
    const a = Math.atan2(y, x);
    return Math.hypot(x, y) < .5 + .42 * Math.abs(Math.cos(2.5 * a));
  }
  if (shape === "wave") return Math.abs(y - .38 * Math.sin(3 * x)) < .2;
  return null;
}
function dotArt(shape, label) {
  const chars = ["\u2022", "*", "\u2726", "\u25cb", "Y"];
  let out = "";
  for (let gy = 0; gy < 22; gy++) for (let gx = 0; gx < 22; gx++) {
    const x = (gx - 10.5) / 10.5, y = (gy - 10.5) / 10.5;
    const inside = inShape(shape, x, y);
    if (inside === null) return null;
    const h = (gx * 73 + gy * 149 + shape.length * 31) % 97;
    if (!inside || h % 17 === 0) continue;
    const px = (14 + gx * 8).toFixed(0), py = (18 + gy * 8).toFixed(0);
    out += `<text x="${px}" y="${py}" opacity="${(.45 + (h % 55) / 100).toFixed(2)}">${chars[h % 5]}</text>`;
  }
  return `<figure class="dotart"><svg viewBox="0 0 200 200" role="img" aria-label="${shape} dot art">${out}</svg>${label ? `<figcaption>${esc(label)}</figcaption>` : ""}</figure>`;
}

function safeUrl(u) {
  u = (u || "").trim();
  if (/^(https?:\/\/|mailto:|tel:|#|\/|\.)/i.test(u)) return esc(u);
  return "#";
}

function okColor(c) {
  return /^[#a-zA-Z0-9(),.%\s-]+$/.test(c || "") ? c : "";
}

function compile(source) {
  const warnings = [];
  let title = "My MeowScript Page";
  let desc = "";
  let theme = themes.light;
  let tpl = null;
  let bg = "", fg = "", accent = "", center = false;
  let fontName = "", darkToggle = false;
  // fine control knobs, all optional
  const knob = { pill: false, gap: 18, pad: 0, width: 0, radius: "", cols: 0, anim: "fade", hover: "lift", align: "", customCss: "", gradient: "", bgImage: "", shadow: "", sticky: true };
  const stack = []; // open row / box / grid containers
  let pendingClass = "", pendingId = "";
  const body = [];
  let group = null; // lines that sit side by side, like feature cards

  const grouped = ["card", "feature", "price", "stat", "review", "product", "team", "step", "tab", "faq", "gallery", "logos", "update"];
  function flush() {
    if (!group) return;
    const cls = { card: "grid", feature: "grid", price: "grid pricing", stat: "stats", review: "grid", product: "grid shop-grid", team: "grid", step: "grid steps", tab: "tabs", faq: "faq", gallery: "gallery", logos: "logos", update: "grid" }[group.kind];
    if (group.kind === "tab") {
      const heads = group.items.map((it, i) => `<button class="tab-btn${i === 0 ? " on" : ""}" data-tab="${i}">${pretty(it[0])}</button>`).join("");
      const panes = group.items.map((it, i) => `<div class="tab-pane${i === 0 ? " on" : ""}"><p>${pretty(it[1] || "")}</p></div>`).join("");
      body.push(`<div class="tabs reveal"><div class="tab-head">${heads}</div>${panes}</div>`);
    } else {
      body.push(`<div class="${cls} reveal">${group.items.join("")}</div>`);
    }
    group = null;
  }
  function addGroup(kind, html) {
    if (!group || group.kind !== kind) { flush(); group = { kind, items: [] }; }
    group.items.push(html);
  }

  function push(html) {
    if (pendingClass || pendingId) {
      html = `<div${pendingId ? ` id="${esc(pendingId)}"` : ""}${pendingClass ? ` class="${esc(pendingClass)}"` : ""}>${html}</div>`;
      pendingClass = ""; pendingId = "";
    }
    body.push(html);
  }

  for (const raw of String(source).split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("//")) continue;
    const m = line.match(/^([a-zA-Z]+)\*\*([\s\S]*)\*\*$/);
    if (!m) { warnings.push("skip: " + line); continue; }
    const word = m[1].toLowerCase();
    const text = m[2].trim();
    const parts = text.split("|").map(p => p.trim());
    if (!grouped.includes(word)) flush();

    if (word === "title") title = text;
    else if (word === "desc" || word === "description") desc = text;
    else if (word === "template") {
      tpl = templates[text.toLowerCase()];
      if (tpl) { theme = Object.assign({}, themes[tpl.theme], tpl); fontName = tpl.font; if (tpl.hero === "center") center = true; }
      else warnings.push("unknown template: " + text + " (try modal, saas, landing, portfolio, shop, blog, restaurant, app)");
    }
    else if (word === "theme") theme = Object.assign({}, theme, themes[text.toLowerCase()] || {});
    else if (word === "bg") bg = okColor(text);
    else if (word === "color") fg = okColor(text);
    else if (word === "accent") accent = okColor(text);
    else if (word === "font") fontName = text.toLowerCase();
    else if (word === "center") center = text.toLowerCase() !== "no";
    else if (word === "darkmode") darkToggle = text.toLowerCase() !== "no";

    else if (word === "gap") knob.gap = Math.max(0, Math.min(120, parseInt(text) || 18));
    else if (word === "pad") knob.pad = Math.max(0, Math.min(200, parseInt(text) || 0));
    else if (word === "width") knob.width = Math.max(320, Math.min(1800, parseInt(text) || 0));
    else if (word === "radius") knob.radius = (parseInt(text) || 0) + "px";
    else if (word === "columns" || word === "cols") knob.cols = Math.max(1, Math.min(6, parseInt(text) || 0));
    else if (word === "anim" || word === "animation") knob.anim = text.toLowerCase();
    else if (word === "hover") knob.hover = text.toLowerCase();
    else if (word === "align") knob.align = ["left","center","right"].includes(text.toLowerCase()) ? text.toLowerCase() : "";
    else if (word === "shadow") knob.shadow = text.toLowerCase();
    else if (word === "sticky") knob.sticky = text.toLowerCase() !== "no";
    else if (word === "pill") knob.pill = text.toLowerCase() !== "no";
    else if (word === "gradient") knob.gradient = parts.map(okColor).filter(Boolean).join(",");
    else if (word === "bgimage") knob.bgImage = safeUrl(text);
    else if (word === "class") pendingClass = text.replace(/[^a-zA-Z0-9 _-]/g, "");
    else if (word === "id") pendingId = text.replace(/[^a-zA-Z0-9_-]/g, "");
    else if (word === "css" || word === "style") {
      // escape hatch for masters, dangerous bits stripped
      knob.customCss += "\n" + text.replace(/[<>]/g, "").replace(/@import[^;]+;?/gi, "")
        .replace(/expression\s*\([^)]*\)/gi, "").replace(/javascript:/gi, "");
    }
    else if (word === "row") { stack.push("row"); push(`<div class="row-flex">`); }
    else if (word === "col" || word === "column") { stack.push("col"); push(`<div class="col-flex">`); }
    else if (word === "box") { stack.push("box"); push(`<div class="box">`); }
    else if (word === "grid") { stack.push("grid"); push(`<div class="grid" style="grid-template-columns:repeat(${Math.max(1, Math.min(6, parseInt(text) || 3))},1fr)">`); }
    else if (word === "end") {
      if (stack.length) { body.push(stack.pop() === "light" ? "</section>" : "</div>"); }
      else warnings.push("end** with nothing open");
    }
    else if (word === "nav") {
      const links = parts.slice(1).map(p => {
        const bits = p.split(/\s+/); const url = bits.length > 1 ? bits.pop() : "#";
        return `<a href="${safeUrl(url)}">${pretty(bits.join(" ") || url)}</a>`;
      }).join("");
      let logo = parts[0], mark = "";
      if (/^[◆▲●■]/.test(logo)) { mark = '<span class="logo-mark" aria-hidden="true"></span>'; logo = logo.slice(1).trim(); }
      push(`<nav class="nav"><a class="logo" href="#">${mark}${pretty(logo)}</a><button class="burger" aria-label="menu">☰</button><div class="nav-links">${links}</div></nav>`);
    }
    else if (word === "banner" || word === "marquee") {
      const inner = `${pretty(parts[0])}${parts[1] ? ` <a href="${safeUrl(parts[2])}">${pretty(parts[1])} →</a>` : ""}`;
      push(`<div class="banner"><div class="banner-track"><span>${inner}</span><span aria-hidden="true">${inner}</span></div></div>`);
    }
    else if (word === "dotart" || word === "asciiart" || word === "art") {
      const shapes = parts[0].split(",").map(s => s.trim()).filter(Boolean);
      const arts = shapes.map(s => { const b = s.split(":"); return dotArt(b[0].trim().toLowerCase(), (b[1] || "").trim()); });
      if (!shapes.length || arts.includes(null)) warnings.push("unknown shape in: " + text + " (try cube, layers, paw, blob, circle, heart, star, wave)");
      else push(`<div class="dotart-grid${arts.length === 1 ? " one" : ""} reveal">${arts.join("")}</div>${parts[1] ? `<p class="small dotart-cap">${pretty(parts[1])}</p>` : ""}`);
    }
    else if (word === "hero") {
      push(`<section class="hero reveal"><h1>${pretty(parts[0])}</h1>${parts[1] ? `<p class="hero-sub">${pretty(parts[1])}</p>` : ""}<div class="hero-btns">${parts[2] ? `<a class="btn" href="${safeUrl(parts[3])}">${pretty(parts[2])}</a>` : ""}${parts[4] ? `<a class="btn ghost" href="${safeUrl(parts[5])}">${pretty(parts[4])}</a>` : ""}</div></section>`);
    }
    else if (word === "badge") push(`<div class="badge reveal">✦ ${pretty(text)}</div>`);
    else if (word === "section") push(`<div class="section-head reveal"><h2>${pretty(parts[0])}</h2>${parts[1] ? `<p>${pretty(parts[1])}</p>` : ""}</div>`);
    else if (word === "heading") push(`<h1 class="reveal">${pretty(text)}</h1>`);
    else if (word === "sub") push(`<h2 class="reveal">${pretty(text)}</h2>`);
    else if (word === "text") push(`<p class="reveal">${pretty(text)}</p>`);
    else if (word === "bold") push(`<p class="reveal"><strong>${pretty(text)}</strong></p>`);
    else if (word === "small") push(`<p class="small">${pretty(text)}</p>`);
    else if (word === "quote") push(`<blockquote class="reveal">${pretty(parts[0])}${parts[1] ? `<cite>— ${pretty(parts[1])}</cite>` : ""}</blockquote>`);
    else if (word === "code") push(`<pre class="reveal">${esc(text.replace(/\\n/g, "\n"))}</pre>`);
    else if (word === "emoji") push(`<div class="big">${esc(text)}</div>`);
    else if (word === "list") push(`<ul class="reveal">${text.split(",").map(i => `<li>${pretty(i.trim())}</li>`).join("")}</ul>`);
    else if (word === "numbered") push(`<ol class="reveal">${text.split(",").map(i => `<li>${pretty(i.trim())}</li>`).join("")}</ol>`);
    else if (word === "button" || word === "ghost") {
      const style = ["white", "dark"].includes((parts[2] || "").toLowerCase()) ? " " + parts[2].toLowerCase() : word === "ghost" ? " ghost" : "";
      push(`<a class="btn${style} reveal" href="${safeUrl(parts[1])}">${pretty(parts[0])}</a>`);
    }
    else if (word === "link") push(`<p><a href="${safeUrl(parts[1])}">${pretty(parts[0])}</a></p>`);
    else if (word === "image") push(`<img class="reveal" src="${safeUrl(parts[0])}" alt="${esc(parts[1] || "")}" loading="lazy">`);
    else if (word === "line") push("<hr>");
    else if (word === "space") push(`<div class="space ${text === "big" ? "big-space" : ""}"></div>`);

    else if (word === "card" || word === "feature") {
      addGroup(word, `<div class="card"><h3>${pretty(parts[0])}</h3><p>${pretty(parts[1] || "")}</p>${parts[2] ? `<a href="${safeUrl(parts[3] || parts[2])}">${pretty(parts[3] ? parts[2] : "Learn more")} →</a>` : ""}</div>`);
    }
    else if (word === "price") {
      const hot = /⭐|popular/i.test(parts[0]);
      const feats = (parts[2] || "").split(",").filter(Boolean).map(f => `<li>${pretty(f.trim())}</li>`).join("");
      addGroup("price", `<div class="card price-card${hot ? " hot" : ""}">${hot ? `<div class="pop">Most popular</div>` : ""}<h3>${pretty(parts[0].replace("⭐", "").trim())}</h3><div class="price">${pretty(parts[1] || "")}</div><ul class="ticks">${feats}</ul>${parts[3] ? `<a class="btn" href="${safeUrl(parts[4])}">${pretty(parts[3])}</a>` : ""}</div>`);
    }
    else if (word === "stat") addGroup("stat", `<div class="stat"><strong>${pretty(parts[0])}</strong><span>${pretty(parts[1] || "")}</span></div>`);
    else if (word === "review" || word === "testimonial") {
      addGroup("review", `<div class="card review"><div class="stars">★★★★★</div><p>“${pretty(parts[0])}”</p><strong>${pretty(parts[1] || "")}</strong>${parts[2] ? `<span class="muted"> · ${pretty(parts[2])}</span>` : ""}</div>`);
    }
    else if (word === "product") {
      addGroup("product", `<div class="card product">${parts[2] ? `<img src="${safeUrl(parts[2])}" alt="${esc(parts[0])}" loading="lazy">` : `<div class="product-emoji">🛍️</div>`}<h3>${pretty(parts[0])}</h3><div class="price">${pretty(parts[1] || "")}</div>${parts[3] ? `<a class="btn small-btn" href="${safeUrl(parts[3])}">Buy now</a>` : ""}</div>`);
    }
    else if (word === "team") {
      const pic = /^https?:/.test(parts[2] || "") ? `<img class="avatar" src="${safeUrl(parts[2])}" alt="">` : `<div class="avatar emoji-avatar">${esc(parts[2] || "😊")}</div>`;
      addGroup("team", `<div class="card person">${pic}<h3>${pretty(parts[0])}</h3><p class="muted">${pretty(parts[1] || "")}</p></div>`);
    }
    else if (word === "step") addGroup("step", `<div class="card step"><h3>${pretty(parts[0])}</h3><p>${pretty(parts[1] || "")}</p></div>`);
    else if (word === "tab") addGroup("tab", parts);
    else if (word === "faq") addGroup("faq", `<details><summary>${pretty(parts[0])}</summary><p>${pretty(parts[1] || "")}</p></details>`);
    else if (word === "gallery") addGroup("gallery", `<figure><img src="${safeUrl(parts[0])}" alt="${esc(parts[1] || "")}" loading="lazy">${parts[1] ? `<figcaption>${pretty(parts[1])}</figcaption>` : ""}</figure>`);
    else if (word === "logos") addGroup("logos", text.split(",").map(n => `<span>${pretty(n.trim())}</span>`).join(""));

    else if (word === "label" || word === "kicker") push(`<div class="label reveal">${pretty(text)}</div>`);
    else if (word === "band") push(`<div class="band-head reveal"><h2>${pretty(parts[0])}</h2>${parts[1] ? `<p>${pretty(parts[1])}</p>` : ""}</div>`);
    else if (word === "chips") push(`<div class="chips reveal">${text.split(",").map(c => `<span>${pretty(c.trim())}</span>`).join("")}</div>`);
    else if (word === "terminal") push(`<div class="terminal reveal"><div class="term-head"><i></i><i></i><i></i><span>${pretty(parts[0] || "terminal")}</span></div><pre>${esc((parts[1] || "").replace(/\\n/g, "\n"))}</pre></div>`);
    else if (word === "dash" || word === "dashboard") push(`<div class="dash reveal">${text.split(",").map(c => { const b = c.trim().split(/\s+/); const v = b.pop(); return `<div><strong>${pretty(v)}</strong><span>${pretty(b.join(" "))}</span></div>`; }).join("")}</div>`);
    else if (word === "light" || word === "lightband") { stack.push("light"); push(`<section class="lightband">`); }
    else if (word === "numrow") push(`<div class="numrow reveal"><b>${pretty(parts[0])}</b><h3>${pretty(parts[1] || "")}</h3><p>${pretty(parts[2] || "")}</p></div>`);
    else if (word === "update") addGroup("update", `<div class="card update-card"><div class="wave"></div><div class="in"><p class="small">${pretty(parts[0])}</p><h3>${pretty(parts[1] || "")}</h3><p>${pretty(parts[2] || "")}</p></div></div>`);
    else if (word === "bigcta") push(`<section class="bigcta reveal"><h2>${pretty(parts[0])}</h2>${parts[1] ? `<p>${pretty(parts[1])}</p>` : ""}<div class="hero-btns" style="justify-content:center">${parts[2] ? `<a class="btn white" href="${safeUrl(parts[3])}">${pretty(parts[2])}</a>` : ""}${parts[4] ? `<a class="btn dark" href="${safeUrl(parts[5])}">${pretty(parts[4])}</a>` : ""}</div></section>`);
    else if (word === "footcols") {
      const cols = text.split(";").map(c => c.trim()).filter(Boolean).map(c => {
        const bits = c.split(":"); const head = bits[0].trim();
        const links = (bits[1] || "").split(",").map(l => { const b = l.trim().split(/\s+/); const u = b.length > 1 ? b.pop() : "#"; return `<a href="${safeUrl(u)}">${pretty(b.join(" ") || u)}</a>`; }).join("");
        return `<div><h4>${pretty(head)}</h4>${links}</div>`;
      }).join("");
      push(`<div class="footcols reveal">${cols}</div>`);
    }
    else if (word === "cta") push(`<section class="cta reveal"><h2>${pretty(parts[0])}</h2>${parts[1] ? `<p>${pretty(parts[1])}</p>` : ""}${parts[2] ? `<a class="btn light" href="${safeUrl(parts[3])}">${pretty(parts[2])}</a>` : ""}</section>`);
    else if (word === "form") {
      const fields = (parts[1] || "Name, Email, Message").split(",").map(f => f.trim()).filter(Boolean);
      const inputs = fields.map(f => /message|msg/i.test(f)
        ? `<label>${esc(f)}<textarea name="${esc(f)}" rows="4" required></textarea></label>`
        : `<label>${esc(f)}<input name="${esc(f)}" type="${/email/i.test(f) ? "email" : /phone|tel/i.test(f) ? "tel" : "text"}" required></label>`).join("");
      push(`<form class="form reveal" data-meow-form><h3>${pretty(parts[0] || "Contact us")}</h3>${inputs}<button class="btn" type="submit">${pretty(parts[2] || "Send")}</button><p class="form-ok" hidden>Thanks! We got your message 🎉</p></form>`);
    }
    else if (word === "newsletter") push(`<form class="form newsletter reveal" data-meow-form><h3>${pretty(parts[0] || "Join our newsletter")}</h3>${parts[1] ? `<p>${pretty(parts[1])}</p>` : ""}<div class="row"><input type="email" placeholder="you@email.com" required><button class="btn" type="submit">${pretty(parts[2] || "Join")}</button></div><p class="form-ok" hidden>You are in 🎉</p></form>`);
    else if (word === "modal" || word === "popup") {
      const id = "m" + Math.abs([...text].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7));
      push(`<button class="btn reveal" data-open="${id}">${pretty(parts[0])}</button><dialog id="${id}" class="modal"><button class="modal-x" data-close aria-label="close">✕</button><h3>${pretty(parts[1] || "")}</h3><p>${pretty(parts[2] || "")}</p>${parts[3] ? `<a class="btn" href="${safeUrl(parts[4])}">${pretty(parts[3])}</a>` : ""}</dialog>`);
    }
    else if (word === "table") {
      const rows = text.split(";").map(r => r.split(",").map(c => c.trim()));
      const head = rows[0].map(c => `<th>${pretty(c)}</th>`).join("");
      const rest = rows.slice(1).map(r => `<tr>${r.map(c => `<td>${pretty(c)}</td>`).join("")}</tr>`).join("");
      push(`<div class="table-wrap reveal"><table><tr>${head}</tr>${rest}</table></div>`);
    }
    else if (word === "progress") {
      const n = Math.max(0, Math.min(100, parseInt(parts[1]) || 0));
      push(`<div class="progress reveal"><div class="progress-top"><span>${pretty(parts[0])}</span><span>${n}%</span></div><div class="bar"><i style="width:${n}%"></i></div></div>`);
    }
    else if (word === "countdown") push(`<div class="countdown reveal" data-countdown="${esc(text)}"><div><strong data-d>0</strong><span>days</span></div><div><strong data-h>0</strong><span>hours</span></div><div><strong data-m>0</strong><span>mins</span></div><div><strong data-s>0</strong><span>secs</span></div></div>`);
    else if (word === "search") push(`<input class="search reveal" type="search" placeholder="${esc(text || "Search...")}" data-search>`);
    else if (word === "socials") {
      const links = text.split(",").map(s => { const b = s.trim().split(/\s+/); const u = b.pop(); return `<a href="${safeUrl(u)}">${pretty(b.join(" ") || u)}</a>`; }).join("");
      push(`<div class="socials reveal">${links}</div>`);
    }
    else if (word === "footer") {
      const links = parts.slice(2).map(p => { const b = p.split(/\s+/); const u = b.length > 1 ? b.pop() : "#"; return `<a href="${safeUrl(u)}">${pretty(b.join(" ") || u)}</a>`; }).join("");
      push(`<footer class="footer"><strong>${pretty(parts[0])}</strong>${parts[1] ? `<p>${pretty(parts[1])}</p>` : ""}<div class="footer-links">${links}</div><small>© ${new Date().getFullYear()} ${pretty(parts[0])} · Made with MeowScript</small></footer>`);
    }
    else if (word === "video") {
      const yt = text.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
      if (yt) push(`<div class="video reveal"><iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen loading="lazy"></iframe></div>`);
      else push(`<video class="reveal" controls src="${safeUrl(text)}"></video>`);
    }
    else warnings.push("unknown word: " + word);
  }
  flush();
  while (stack.length) body.push(stack.pop() === "light" ? "</section>" : "</div>");

  const pageBg = bg || theme.bg, pageFg = fg || theme.fg;
  const acc = accent || theme.accent, acc2 = theme.accent2 || acc;
  const radius = knob.radius || (tpl && tpl.radius) || "18px";
  const font = fonts[fontName] || ["system-ui", ""];
  const wide = knob.width ? knob.width + "px" : tpl && tpl.narrow ? "820px" : "1120px";
  const heroAlign = tpl && tpl.hero === "left" ? "left" : "center";

  const css = `
  *{box-sizing:border-box} [hidden]{display:none!important}
  html{scroll-behavior:smooth}
  body{margin:0;font-family:${font[0]},system-ui,sans-serif;background:${esc(pageBg)};color:${esc(pageFg)};line-height:1.6}
  ${tpl && tpl.grid ? `body{background-image:linear-gradient(${theme.line} 1px,transparent 1px),linear-gradient(90deg,${theme.line} 1px,transparent 1px);background-size:44px 44px}` : ""}
  ${tpl && tpl.glow ? `body{background:radial-gradient(900px 500px at 50% -10%,${acc}55,transparent),${esc(pageBg)}}` : ""}
  ${knob.gradient ? `body{background:linear-gradient(135deg,${knob.gradient})}` : ""}
  ${knob.bgImage && knob.bgImage !== "#" ? `body{background-image:url(${knob.bgImage});background-size:cover;background-attachment:fixed}` : ""}
  main{max-width:${wide};${knob.pad ? `padding-top:${knob.pad}px;` : ""}${knob.align ? `text-align:${knob.align};` : ""}margin:0 auto;padding:0 22px 80px;${center ? "text-align:center;" : ""}}
  h1{font-size:clamp(38px,7vw,68px);line-height:1.04;letter-spacing:-.02em;margin:.35em 0}
  h2{font-size:clamp(27px,4vw,38px);line-height:1.15;margin:1.4em 0 .4em}
  h3{font-size:21px;margin:0 0 8px}
  p{font-size:18px} .small{font-size:14px;color:${theme.muted}} .muted{color:${theme.muted}}
  a{color:${acc}} img,video{max-width:100%;border-radius:${radius};margin:16px 0}
  .nav{position:sticky;top:12px;z-index:50;display:flex;align-items:center;gap:18px;margin:14px 0 30px;
    padding:12px 18px;border:1px solid ${theme.line};border-radius:999px;background:${theme.card}dd;backdrop-filter:blur(12px);text-align:left}
  .logo{font-weight:800;font-size:20px;color:${esc(pageFg)};text-decoration:none;margin-right:auto}
  .nav-links{display:flex;gap:20px;align-items:center}
  .nav-links a{color:${esc(pageFg)};text-decoration:none;font-weight:600;font-size:15px}
  .nav-links a:last-child{background:${acc};color:#fff;padding:8px 18px;border-radius:999px}
  .burger{display:none;background:none;border:0;font-size:22px;color:${esc(pageFg)};cursor:pointer}
  .accent{color:${acc}}
  .logo-mark{display:inline-block;width:38px;height:25px;margin-right:11px;vertical-align:-3px;
    background:linear-gradient(135deg,#bef264,#4ade80 55%,#16a34a);
    clip-path:polygon(25% 0,50% 42%,75% 0,100% 42%,75% 100%,50% 58%,25% 100%,0 42%)}
  .banner{width:100vw;margin-left:calc(50% - 50vw);overflow:hidden;background:linear-gradient(90deg,${acc},${acc2});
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
  .dotart{margin:0;text-align:center;color:${acc}}
  .dotart svg{width:100%;max-width:360px;height:auto;filter:drop-shadow(0 0 9px ${acc}88);animation:dotglow 3.2s ease-in-out infinite alternate}
  .dotart svg text{font:12px ui-monospace,monospace;fill:currentColor}
  .dotart-cap{text-align:center}
  @keyframes dotglow{from{opacity:.82}to{opacity:1}}
  .hero{padding:64px 10px 44px;text-align:${heroAlign}}
  .hero h1{background:linear-gradient(92deg,${esc(pageFg)} 30%,${acc} 75%,${acc2});-webkit-background-clip:text;background-clip:text;color:transparent}
  .hero-sub{font-size:clamp(18px,2.6vw,22px);color:${theme.muted};max-width:680px;${heroAlign === "center" ? "margin:0 auto;" : ""}}
  .hero-btns{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px;${heroAlign === "center" ? "justify-content:center;" : ""}}
  .badge{display:inline-block;padding:6px 16px;border:1px solid ${theme.line};border-radius:999px;background:${theme.card};font-weight:600;font-size:14px;margin-top:20px}
  .section-head{text-align:center;max-width:680px;margin:64px auto 8px}
  .section-head p{color:${theme.muted};margin:0}
  .btn{display:inline-block;background:linear-gradient(92deg,${acc},${acc2});color:#fff;text-decoration:none;border:0;cursor:pointer;
    font:700 17px inherit;padding:14px 30px;border-radius:999px;margin:10px 4px;box-shadow:0 10px 26px ${acc}44;transition:transform .18s,box-shadow .18s}
  .btn:hover{transform:translateY(-2px);box-shadow:0 16px 34px ${acc}55}
  .btn.ghost{background:transparent;color:${esc(pageFg)};border:1.5px solid ${theme.line};box-shadow:none}
  .btn.light{background:#fff;color:${acc}}
  .small-btn{padding:10px 22px;font-size:15px}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px;margin:26px 0;text-align:left}
  .card{background:${theme.card};border:1px solid ${theme.line};border-radius:${radius};padding:26px;
    box-shadow:0 6px 24px rgba(0,0,0,.06);transition:transform .2s,box-shadow .2s}
  .card:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(0,0,0,.12)}
  .card p{color:${theme.muted};margin:0 0 10px}
  .price-card{text-align:center;position:relative}
  .price-card.hot{border:2px solid ${acc};transform:scale(1.03)}
  .pop{position:absolute;top:-14px;left:50%;transform:translateX(-50%);background:${acc};color:#fff;
    font-size:13px;font-weight:700;padding:4px 14px;border-radius:999px;white-space:nowrap}
  .price{font-size:36px;font-weight:800;margin:8px 0}
  .ticks{list-style:none;padding:0;text-align:left;line-height:2}
  .ticks li::before{content:"✓ ";color:${acc};font-weight:800}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:18px;margin:34px 0;text-align:center}
  .stat strong{display:block;font-size:44px;background:linear-gradient(92deg,${acc},${acc2});-webkit-background-clip:text;background-clip:text;color:transparent}
  .stat span{color:${theme.muted};font-weight:600}
  .stars{color:#f59f00;letter-spacing:3px;margin-bottom:10px}
  .product{text-align:center} .product img{height:190px;width:100%;object-fit:cover;margin:0 0 14px}
  .product-emoji{font-size:64px;padding:26px 0}
  .person{text-align:center}
  .avatar{width:92px;height:92px;border-radius:50%;object-fit:cover;margin:0 auto 12px}
  .emoji-avatar{display:flex;align-items:center;justify-content:center;font-size:44px;background:${theme.line}}
  .steps{counter-reset:step} .step{position:relative;padding-top:56px}
  .step::before{counter-increment:step;content:counter(step);position:absolute;top:20px;left:26px;width:32px;height:32px;
    border-radius:50%;background:${acc};color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center}
  .faq{max-width:780px;margin:26px auto;text-align:left}
  .faq details{background:${theme.card};border:1px solid ${theme.line};border-radius:14px;padding:16px 20px;margin:10px 0}
  .faq summary{font-weight:700;cursor:pointer;font-size:17px}
  .faq p{color:${theme.muted}}
  .gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;margin:26px 0}
  .gallery figure{margin:0} .gallery img{height:220px;width:100%;object-fit:cover;margin:0}
  .gallery figcaption{color:${theme.muted};font-size:14px;margin-top:6px}
  .logos{display:flex;gap:38px;flex-wrap:wrap;justify-content:center;align-items:center;margin:30px 0;color:${theme.muted};
    font-weight:800;font-size:21px;opacity:.75;letter-spacing:.02em}
  .tabs{max-width:820px;margin:30px auto;text-align:left}
  .tab-head{display:flex;gap:8px;flex-wrap:wrap}
  .tab-btn{font:700 15px inherit;padding:10px 20px;border-radius:999px;border:1.5px solid ${theme.line};
    background:${theme.card};color:${esc(pageFg)};cursor:pointer}
  .tab-btn.on{background:${acc};color:#fff;border-color:${acc}}
  .tab-pane{display:none;background:${theme.card};border:1px solid ${theme.line};border-radius:${radius};padding:24px;margin-top:14px}
  .tab-pane.on{display:block}
  .cta{text-align:center;color:#fff;border-radius:28px;padding:58px 26px;margin:64px 0;
    background:linear-gradient(120deg,${acc},${acc2})}
  .cta p{opacity:.92}
  .form{max-width:560px;margin:34px auto;background:${theme.card};border:1px solid ${theme.line};
    border-radius:${radius};padding:30px;text-align:left;box-shadow:0 10px 34px rgba(0,0,0,.08)}
  .form label{display:block;font-weight:600;margin:14px 0 6px}
  .form input,.form textarea,.search{width:100%;font:16px inherit;padding:13px 15px;border:1.5px solid ${theme.line};
    border-radius:12px;background:${esc(pageBg)};color:${esc(pageFg)}}
  .form input:focus,.form textarea:focus,.search:focus{outline:2px solid ${acc};border-color:transparent}
  .form .row{display:flex;gap:10px} .form .row .btn{margin:0;white-space:nowrap}
  .form-ok{color:${acc};font-weight:700}
  .search{max-width:520px;margin:22px auto;display:block;border-radius:999px;padding:14px 22px}
  .modal{border:0;border-radius:24px;padding:36px;max-width:min(480px,92vw);background:${theme.card};color:${esc(pageFg)};
    box-shadow:0 30px 80px rgba(0,0,0,.35);text-align:left}
  .modal::backdrop{background:rgba(10,8,20,.55);backdrop-filter:blur(4px)}
  .modal-x{position:absolute;top:14px;right:16px;background:none;border:0;font-size:19px;cursor:pointer;color:${theme.muted}}
  .table-wrap{overflow:auto;margin:26px 0;border:1px solid ${theme.line};border-radius:${radius}}
  table{width:100%;border-collapse:collapse;background:${theme.card};text-align:left}
  th,td{padding:14px 18px;border-bottom:1px solid ${theme.line}}
  th{background:${acc}18}
  .progress{max-width:640px;margin:18px auto;text-align:left}
  .progress-top{display:flex;justify-content:space-between;font-weight:600}
  .progress .bar{height:12px;background:${theme.line};border-radius:99px;overflow:hidden}
  .progress .bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,${acc},${acc2})}
  .countdown{display:flex;gap:14px;justify-content:center;margin:30px 0;flex-wrap:wrap}
  .countdown div{background:${theme.card};border:1px solid ${theme.line};border-radius:16px;padding:16px 20px;min-width:92px;text-align:center}
  .countdown strong{display:block;font-size:36px} .countdown span{color:${theme.muted};font-size:13px}
  .socials{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:22px 0}
  .socials a{border:1.5px solid ${theme.line};padding:9px 20px;border-radius:999px;text-decoration:none;font-weight:700;color:${esc(pageFg)}}
  .footer{margin-top:80px;padding:44px 10px 10px;border-top:1px solid ${theme.line};text-align:center;color:${theme.muted}}
  .footer strong{color:${esc(pageFg)};font-size:21px}
  .footer-links{display:flex;gap:22px;justify-content:center;flex-wrap:wrap;margin:16px 0}
  .footer-links a{color:${theme.muted};text-decoration:none;font-weight:600}
  blockquote{border-left:5px solid ${acc};margin:28px auto;padding:6px 22px;font-size:23px;max-width:760px;text-align:left}
  blockquote cite{display:block;font-size:16px;color:${theme.muted};margin-top:8px}
  pre{background:${theme.card};border:1px solid ${theme.line};border-radius:14px;padding:18px;overflow:auto;text-align:left}
  code{background:${theme.line};border-radius:7px;padding:2px 8px;font-size:.92em}
  pre code{background:none;padding:0}
  ul,ol{font-size:18px;line-height:1.9;text-align:left;max-width:720px;margin:16px auto}
  .big{font-size:76px;line-height:1.2}
  .video{position:relative;padding-top:56.25%;margin:20px 0}
  .video iframe{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:${radius}}
  hr{border:0;border-top:2px solid ${theme.line};margin:40px 0}
  .space{height:26px}.big-space{height:72px}

  .label{font:600 12px ui-monospace,monospace;letter-spacing:.24em;text-transform:uppercase;color:${acc};margin:76px 0 12px;text-align:left}
  .band-head{text-align:left;max-width:860px;margin:14px 0 22px}
  .band-head h2{font-size:clamp(32px,5vw,54px);letter-spacing:-.03em;line-height:1.08;margin:0 0 14px}
  .band-head p{color:${theme.muted};font-size:20px;margin:0}
  .chips{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0;text-align:left}
  .chips span{border:1px solid ${theme.line};border-radius:999px;padding:6px 15px;font:600 13px ui-monospace,monospace;color:${theme.muted};background:${theme.card}}
  .terminal{background:#050805;border:1px solid #262626;border-radius:14px;text-align:left;overflow:hidden;margin:26px 0}
  .term-head{padding:11px 16px;border-bottom:1px solid #1e1e1e;color:#8a8a8a;font:12px ui-monospace,monospace;display:flex;gap:8px;align-items:center}
  .term-head i{width:10px;height:10px;border-radius:50%;background:#2e2e2e;display:inline-block}
  .terminal pre{background:none;border:0;margin:0;color:#d9ffd2;font:14px/1.75 ui-monospace,monospace}
  .dash{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:1px;background:${theme.line};border:1px solid ${theme.line};border-radius:14px;overflow:hidden;margin:26px 0;text-align:left}
  .dash div{background:${theme.card};padding:22px}
  .dash strong{display:block;font-size:34px;letter-spacing:-.02em}
  .dash span{color:${theme.muted};font:600 11px ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase}
  .lightband{width:100vw;margin:80px calc(50% - 50vw);padding:76px max(22px,calc(50vw - 538px));background:#e9eee5;color:#101510;text-align:left}
  .lightband .card{background:#f5f8f2;border-color:#d3dccf;color:#101510}
  .lightband .card p,.lightband .muted,.lightband .small,.lightband .band-head p{color:#5a665a}
  .lightband blockquote{border-color:${acc};color:#101510;max-width:none;font-size:clamp(24px,3.4vw,36px);line-height:1.35}
  .lightband .logos{color:#101510;opacity:.6;justify-content:space-between}
  .numrow{display:grid;grid-template-columns:70px 1fr 1.25fr;gap:26px;padding:32px 0;border-top:1px solid ${theme.line};text-align:left;align-items:start}
  .numrow b{font:600 15px ui-monospace,monospace;color:${acc}}
  .numrow h3{font-size:25px;letter-spacing:-.02em}
  .numrow p{color:${theme.muted};margin:0}
  @media(max-width:720px){.numrow{grid-template-columns:42px 1fr}.numrow p{grid-column:2}}
  .bigcta{text-align:center;padding:96px 10px 26px}
  .bigcta h2{font-size:clamp(42px,6.5vw,68px);letter-spacing:-.035em;line-height:1.05;margin:0 0 16px}
  .bigcta p{color:${theme.muted};font-size:20px}
  .footcols{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:30px;text-align:left;margin:56px 0 24px;padding-top:44px;border-top:1px solid ${theme.line}}
  .footcols h4{font:600 11px ui-monospace,monospace;letter-spacing:.22em;text-transform:uppercase;color:${theme.muted};margin:0 0 14px}
  .footcols a{display:block;color:${esc(pageFg)};text-decoration:none;padding:5px 0;font-size:15px;opacity:.85}
  .update-card{overflow:hidden;padding:0}
  .update-card .wave{height:118px;background:radial-gradient(420px 120px at 20% 120%,${acc}cc,transparent),radial-gradient(420px 140px at 85% -20%,${acc2}99,transparent),linear-gradient(120deg,#0a140a,#173d17)}
  .update-card .in{padding:22px}
  .dotart figcaption{font:600 11px ui-monospace,monospace;letter-spacing:.24em;text-transform:uppercase;color:${theme.muted};margin-top:8px}
  .reveal{opacity:0;transform:translateY(18px);transition:opacity .6s,transform .6s}
  .reveal.in{opacity:1;transform:none}
  .grid,.gallery{gap:${knob.gap}px}
  ${knob.cols ? `.grid{grid-template-columns:repeat(${knob.cols},1fr)} @media(max-width:900px){.grid{grid-template-columns:repeat(2,1fr)}} @media(max-width:560px){.grid{grid-template-columns:1fr}}` : ""}
  .row-flex{display:flex;gap:${knob.gap}px;flex-wrap:wrap;align-items:stretch;margin:22px 0;text-align:left}
  .row-flex>*{flex:1 1 240px}
  .col-flex{display:flex;flex-direction:column;gap:${knob.gap}px}
  .box{background:${theme.card};border:1px solid ${theme.line};border-radius:${radius};padding:30px;margin:24px 0;text-align:left}
  ${knob.hover === "none" ? ".card:hover{transform:none}" : knob.hover === "zoom" ? ".card:hover{transform:scale(1.04)}" : knob.hover === "glow" ? `.card:hover{transform:none;box-shadow:0 0 0 2px ${acc},0 18px 44px ${acc}55}` : ""}
  ${knob.shadow === "none" ? ".card,.form{box-shadow:none}" : knob.shadow === "big" ? ".card{box-shadow:0 28px 60px rgba(0,0,0,.22)}" : ""}
  ${knob.sticky ? "" : ".nav{position:static}"}
  ${knob.anim === "none" ? ".reveal{opacity:1;transform:none;transition:none}" : knob.anim === "slide" ? ".reveal{transform:translateX(-34px)}" : knob.anim === "zoom" ? ".reveal{transform:scale(.92)}" : knob.anim === "bounce" ? ".reveal{transform:translateY(34px)} .reveal.in{transition:opacity .6s,transform .7s cubic-bezier(.2,1.6,.4,1)}" : ""}
  ${knob.customCss}
  ${(knob.pill || (tpl && tpl.pill)) ? ".btn{border-radius:999px;padding:15px 34px;font-weight:600}" : ""}
  ${tpl && tpl.plain ? `
  body{background:#000}
  .banner{background:${acc};color:#000}
  .banner a{color:#000;text-decoration:underline}
  .nav{top:0;margin:0 calc(50% - 50vw) 8px;padding:17px max(22px,calc(50vw - 538px));border:0;
    border-bottom:1px solid #1f1f1f;border-radius:0;background:rgba(0,0,0,.94)}
  .logo{font-size:27px;letter-spacing:-.02em}
  .nav-links a:last-child{background:#fff;color:#000}
  .burger{font-size:26px}
  .hero{padding:76px 8px 30px}
  .hero h1{background:none;color:#fff;font-weight:650;letter-spacing:-.035em;
    font-size:clamp(44px,7.5vw,78px);line-height:1.08}
  .hero h1 .accent{color:${acc}}
  .hero-sub{color:#c7c7c7;max-width:790px;font-size:clamp(19px,2.6vw,23px);line-height:1.45}
  .hero-btns .btn{background:#fff;color:#000;box-shadow:none;padding:16px 36px;font-weight:600}
  .hero-btns .btn.ghost,.hero-btns .btn.dark{background:#161616;color:#fff;border:1px solid #333}
  .logos{justify-content:space-between;color:#e5e5e5;opacity:.55;font-size:27px;margin:54px 6px 12px}
  .logos span:nth-child(2){font-family:Georgia,serif;font-weight:500;letter-spacing:.16em}
  .logos span:nth-child(3){font-size:19px;letter-spacing:.2em}
  .card{background:#070907}
  @media (max-width:720px){.nav-links{top:70px;right:16px}.logos{font-size:16px;gap:10px}
    .logos span:nth-child(3){font-size:12px}.dotart-grid{gap:6px}.hero{padding-top:52px}}` : ""}
  @media (prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none;transition:none}
    .banner-track,.dotart svg{animation:none}}
  @media (max-width:720px){
    .burger{display:block;margin-left:auto}
    .nav-links{display:none;position:absolute;top:64px;right:0;flex-direction:column;align-items:stretch;
      background:${theme.card};border:1px solid ${theme.line};border-radius:18px;padding:16px;min-width:200px}
    .nav-links.open{display:flex}
    .hero{padding:38px 4px 28px}
  }`;

  const js = `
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
  } else document.querySelectorAll(".reveal").forEach(e=>e.classList.add("in"))`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${desc ? `<meta name="description" content="${esc(desc)}">\n<meta property="og:title" content="${esc(title)}">\n<meta property="og:description" content="${esc(desc)}">` : ""}
${font[1] ? `<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="${font[1]}" rel="stylesheet">` : ""}
<style>${css}</style>
</head>
<body>
<main>
${darkToggle ? `<button class="btn ghost" onclick="document.body.style.filter=document.body.style.filter?'':'invert(1) hue-rotate(180deg)'">🌙 Dark / Light</button>` : ""}
${body.join("\n")}
</main>
<script>${js}<\/script>
</body>
</html>`;
  return { html, warnings };
}

if (typeof module !== "undefined") module.exports = { compile, templates, themes };
