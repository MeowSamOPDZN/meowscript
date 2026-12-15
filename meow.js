// MeowScript turns easy lines into a web page
// one line looks like this: heading**Hello World!**

const themes = {
  light: { bg: "#fff8f0", fg: "#23202b", accent: "#7c4dff", card: "#ffffff" },
  dark: { bg: "#17141f", fg: "#f5f1ff", accent: "#b388ff", card: "#241f33" },
  pink: { bg: "#fff0f6", fg: "#3d1230", accent: "#e64980", card: "#ffffff" },
  blue: { bg: "#eef6ff", fg: "#102a43", accent: "#1971c2", card: "#ffffff" },
  green: { bg: "#eefbf3", fg: "#123524", accent: "#2b8a3e", card: "#ffffff" },
  sunset: { bg: "#fff4e6", fg: "#3d2200", accent: "#e8590c", card: "#fffaf2" }
};

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// *word* becomes italic, `word` becomes code
function pretty(s) {
  return esc(s)
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function safeUrl(u) {
  u = (u || "").trim();
  if (/^(https?:\/\/|mailto:|#|\/)/i.test(u)) return esc(u);
  return "#";
}

function compile(source) {
  const warnings = [];
  let title = "My MeowScript Page";
  let theme = themes.light;
  let bg = "", fg = "", center = false;
  const body = [];

  for (const raw of String(source).split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("//")) continue;
    const m = line.match(/^([a-zA-Z]+)\*\*([\s\S]*)\*\*$/);
    if (!m) { warnings.push("skip: " + line); continue; }
    const word = m[1].toLowerCase();
    const text = m[2].trim();
    const parts = text.split("|").map(p => p.trim());

    if (word === "title") title = text;
    else if (word === "theme") theme = themes[text.toLowerCase()] || theme;
    else if (word === "bg") bg = text;
    else if (word === "color") fg = text;
    else if (word === "center") center = text.toLowerCase() !== "no";
    else if (word === "heading") body.push(`<h1>${pretty(text)}</h1>`);
    else if (word === "sub") body.push(`<h2>${pretty(text)}</h2>`);
    else if (word === "text") body.push(`<p>${pretty(text)}</p>`);
    else if (word === "bold") body.push(`<p><strong>${pretty(text)}</strong></p>`);
    else if (word === "small") body.push(`<p class="small">${pretty(text)}</p>`);
    else if (word === "quote") body.push(`<blockquote>${pretty(text)}</blockquote>`);
    else if (word === "code") body.push(`<pre>${esc(text)}</pre>`);
    else if (word === "emoji") body.push(`<div class="big">${esc(text)}</div>`);
    else if (word === "list") body.push("<ul>" + text.split(",").map(i => `<li>${pretty(i.trim())}</li>`).join("") + "</ul>");
    else if (word === "numbered") body.push("<ol>" + text.split(",").map(i => `<li>${pretty(i.trim())}</li>`).join("") + "</ol>");
    else if (word === "button") body.push(`<a class="btn" href="${safeUrl(parts[1])}">${pretty(parts[0])}</a>`);
    else if (word === "link") body.push(`<p><a href="${safeUrl(parts[1])}">${pretty(parts[0])}</a></p>`);
    else if (word === "image") body.push(`<img src="${safeUrl(parts[0])}" alt="${esc(parts[1] || "")}">`);
    else if (word === "card") body.push(`<div class="card"><h3>${pretty(parts[0])}</h3><p>${pretty(parts[1] || "")}</p></div>`);
    else if (word === "line") body.push("<hr>");
    else if (word === "space") body.push(`<div class="space ${text === "big" ? "big-space" : ""}"></div>`);
    else if (word === "video") {
      const yt = text.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
      if (yt) body.push(`<div class="video"><iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen></iframe></div>`);
      else body.push(`<video controls src="${safeUrl(text)}"></video>`);
    }
    else warnings.push("unknown word: " + word);
  }

  const pageBg = bg || theme.bg;
  const pageFg = fg || theme.fg;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>
  body { margin:0; font-family: system-ui, sans-serif; background:${esc(pageBg)}; color:${esc(pageFg)}; }
  main { max-width:760px; margin:0 auto; padding:48px 22px 70px; ${center ? "text-align:center;" : ""} }
  h1 { font-size:clamp(34px,7vw,58px); line-height:1.05; margin:.2em 0; }
  h2 { font-size:28px; margin:1.2em 0 .4em; }
  p { font-size:19px; line-height:1.6; }
  .small { font-size:14px; opacity:.75; }
  .big { font-size:72px; line-height:1.2; }
  blockquote { border-left:5px solid ${theme.accent}; margin:24px 0; padding:4px 18px; font-size:22px; }
  pre, code { background:${theme.card}; border-radius:8px; }
  pre { padding:16px; overflow:auto; }
  code { padding:2px 7px; }
  ul, ol { font-size:19px; line-height:1.9; ${center ? "display:inline-block; text-align:left;" : ""} }
  .btn { display:inline-block; background:${theme.accent}; color:#fff; text-decoration:none;
         font-weight:700; font-size:18px; padding:14px 28px; border-radius:999px; margin:12px 6px; }
  a { color:${theme.accent}; }
  img, video { max-width:100%; border-radius:18px; margin:16px 0; }
  .video { position:relative; padding-top:56.25%; margin:16px 0; }
  .video iframe { position:absolute; inset:0; width:100%; height:100%; border:0; border-radius:18px; }
  .card { background:${theme.card}; border-radius:20px; padding:22px 26px; margin:16px 0;
          box-shadow:0 8px 30px rgba(0,0,0,.08); text-align:left; }
  .card h3 { margin:0 0 6px; font-size:24px; }
  .card p { margin:0; }
  hr { border:0; border-top:2px solid ${theme.accent}; opacity:.35; margin:34px 0; }
  .space { height:26px; } .big-space { height:70px; }
</style>
</head>
<body>
<main>
${body.join("\n")}
</main>
</body>
</html>`;
  return { html, warnings };
}

if (typeof module !== "undefined") module.exports = { compile };
