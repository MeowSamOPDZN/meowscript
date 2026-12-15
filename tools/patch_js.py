import json, pathlib
root = pathlib.Path.home() / "workspace/meowscript"
js = (root / "meow.js").read_text()
if "APP_RUNTIME" in js:
    print("already patched"); raise SystemExit
runtime = (root / "src/runtime.js").read_text()
backend = (root / "src/backend.js").read_text()
appcss = (root / "src/app.css").read_text()
assert "</script" not in runtime.lower()
shared = ("\n// app runtime, backend and styles live in src/ and get baked in here\n"
          "const APP_RUNTIME = " + json.dumps(runtime) + ";\n"
          "const APP_CSS = " + json.dumps(appcss) + ";\n"
          "const BACKEND_JS = " + json.dumps(backend) + ";\n")
js = js.replace("\nfunction esc(s) {", shared + "\nfunction esc(s) {", 1)

tpl = (root / "src/templates.txt").read_text().rstrip()
anchor = '  app: { theme: "blue", bg: "#f2f7ff", fg: "#0b1f3a", accent: "#2563eb", accent2: "#06b6d4", card: "#ffffff", muted: "#5b7290", line: "#dbeafe", font: "inter", radius: "26px", hero: "center" }\n};'
assert anchor in js
js = js.replace(anchor, anchor[:-3] + ",\n" + tpl + "\n};", 1)

js = js.replace("  const stack = []; // open row / box / grid containers",
"""  const stack = []; // open row / box / grid containers
  // full-stack spec: any app word turns the backend on by itself
  const spec = { title: "", collections: [], custom: {}, backend: false };
  const srcLines = String(source).split("\\n").map(l => l.trim());
  const hasWord = w => srcLines.some(l => l.toLowerCase().startsWith(w + "**"));
  const wantsCart = hasWord("cart") || hasWord("checkout") || hasWord("shop");
  function useCollection(name) {
    spec.backend = true;
    if (name && !spec.collections.includes(name)) spec.collections.push(name);
  }""", 1)
js = js.replace('    if (word === "title") title = text;',
                '    if (word === "title") { title = text; spec.title = text; }', 1)

old_product = [l for l in js.splitlines() if 'addGroup("product"' in l][0]
new_product = '''      const priceNum = (parts[1] || "").replace(/[^0-9.]/g, "");
      addGroup("product", `<div class="card product">${parts[2] ? `<img src="${safeUrl(parts[2])}" alt="${esc(parts[0])}" loading="lazy">` : `<div class="product-emoji">🛍️</div>`}<h3>${pretty(parts[0])}</h3><div class="price">${pretty(parts[1] || "")}</div>${wantsCart ? `<button class="btn small-btn" data-add-cart="${esc(parts[0])}" data-price="${priceNum}">Add to cart 🛒</button>` : parts[3] ? `<a class="btn small-btn" href="${safeUrl(parts[3])}">Buy now</a>` : ""}</div>`);'''
js = js.replace(old_product, new_product, 1)

js = js.replace('push(`<form class="form reveal" data-meow-form><h3>${pretty(parts[0] || "Contact us")}</h3>',
                'useCollection("submissions");\n      push(`<form class="form reveal" data-meow-form="${esc(parts[0] || "Contact us")}"><h3>${pretty(parts[0] || "Contact us")}</h3>', 1)
js = js.replace('push(`<form class="form newsletter reveal" data-meow-form>',
                'useCollection("submissions");\n      push(`<form class="form newsletter reveal" data-meow-form="newsletter">', 1)

app_words = (root / "src/app-words.txt").read_text().rstrip()
js = js.replace('    else warnings.push("unknown word: " + word);', app_words, 1)

js = js.replace("  const css = `\n  *{box-sizing:border-box}",
                "  const css = `\n  :root{--meow-card:${theme.card};--meow-line:${theme.line};--meow-bg:${esc(pageBg)}}\n  *{box-sizing:border-box}", 1)
js = js.replace("${knob.customCss}", '${spec.backend ? APP_CSS : ""}\n  ${knob.customCss}', 1)
js = js.replace("<script>${js}<\\/script>",
                '<script>${js}<\\/script>\n${spec.backend ? `<script>${APP_RUNTIME}<\\/script>` : ""}', 1)
js = js.replace("  return { html, warnings };", "  spec.title = title;\n  return { html, warnings, spec };", 1)

build = '''
// one .meow file in, a whole full-stack app out:
// index.html for the page, api/meow.js for the backend
function buildApp(source) {
  const out = compile(source);
  const spec = out.spec;
  const files = { "index.html": out.html };
  if (spec.backend) {
    files["api/meow.js"] = BACKEND_JS.replace("__MEOW_SPEC__", JSON.stringify(spec));
    files["vercel.json"] = JSON.stringify({ cleanUrls: true }, null, 2);
    files["README-app.md"] = "# " + spec.title + "\\n\\nMade with MeowScript. Deploy this folder on Vercel and the backend at /api/meow just works.\\nSet MEOW_ADMIN in your host settings to use the admin dashboard.\\nServerless data can reset on cold starts; run meow serve page.meow for a real SQLite database.\\n";
  }
  return { files, warnings: out.warnings, spec };
}
'''
js = js.replace('if (typeof module !== "undefined") module.exports = { compile, templates, themes };',
                build + '\nif (typeof module !== "undefined") module.exports = { compile, buildApp, templates, themes };', 1)
(root / "meow.js").write_text(js)
print("patched", len(js))
