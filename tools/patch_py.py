import json, pathlib, re
root = pathlib.Path.home() / "workspace/meowscript"

# shared strings module, baked from src/ so JS and Python stay in sync
shared = ("# baked from src/ by tools/patch_py.py, do not edit by hand\n"
          "APP_RUNTIME = " + repr((root / "src/runtime.js").read_text()) + "\n"
          "APP_CSS = " + repr((root / "src/app.css").read_text()) + "\n"
          "BACKEND_JS = " + repr((root / "src/backend.js").read_text()) + "\n")
(root / "python/meowscript/_shared.py").write_text(shared)

p = root / "python/meowscript/__init__.py"
s = p.read_text()
if "APP_RUNTIME" in s:
    print("already patched"); raise SystemExit
s = s.replace('__version__ = "0.5.0"', '__version__ = "0.6.0"', 1)
s = s.replace("import re\n", "import re\n\nfrom ._shared import APP_CSS, APP_RUNTIME, BACKEND_JS\n", 1)

# new templates, converted from the JS list
tpl_lines = []
for line in (root / "src/templates.txt").read_text().splitlines():
    m = re.match(r'\s*(\w+): \{ (.*) \},?$', line)
    if not m:
        continue
    pairs = []
    for kv in m.group(2).split(", "):
        k, v = kv.split(": ", 1)
        pairs.append(f"{k}={v}")
    tpl_lines.append(f'    "{m.group(1)}": dict({", ".join(pairs)}),')
s = s.replace('    "app": dict(theme="blue", bg="#f2f7ff", fg="#0b1f3a", accent="#2563eb", accent2="#06b6d4", card="#ffffff", muted="#5b7290", line="#dbeafe", font="inter", radius="26px", hero="center"),\n}',
              '    "app": dict(theme="blue", bg="#f2f7ff", fg="#0b1f3a", accent="#2563eb", accent2="#06b6d4", card="#ffffff", muted="#5b7290", line="#dbeafe", font="inter", radius="26px", hero="center"),\n'
              + "\n".join(tpl_lines) + "\n}", 1)

s = s.replace("def compile(source):", "def _compile_full(source):", 1)
s = s.replace("""    stack = []
    pending = {"class": "", "id": ""}""",
"""    stack = []
    pending = {"class": "", "id": ""}
    # full-stack spec: any app word turns the backend on by itself
    spec = {"title": "", "collections": [], "custom": {}, "backend": False}
    src_lines = [l.strip().lower() for l in str(source).splitlines()]
    wants_cart = any(l.startswith(w + "**") for l in src_lines for w in ("cart", "checkout", "shop"))

    def use_collection(name):
        spec["backend"] = True
        if name and name not in spec["collections"]:
            spec["collections"].append(name)""", 1)

# title into spec
s = re.sub(r'if word == "title":\n(\s+)title = text',
           'if word == "title":\n\\1title = text\n\\1spec["title"] = text', s, count=1)

# product cart button
prod = [l for l in s.splitlines() if 'add_group("product"' in l]
if prod:
    old = prod[0]
    indent = old[:len(old) - len(old.lstrip())]
    new = (indent + 'price_num = re.sub(r"[^0-9.]", "", p(1))\n'
           + indent + 'buy = (f\'<button class="btn small-btn" data-add-cart="{_esc(parts[0])}" data-price="{price_num}">Add to cart 🛒</button>\' if wants_cart else '
           + 'f\'<a class="btn small-btn" href="{_url(p(3))}">Buy now</a>\' if p(3) else "")\n'
           + old.replace('{f\'<a class="btn small-btn" href="{_url(p(3))}">Buy now</a>\' if p(3) else ""}', "{buy}"))
    s = s.replace(old, new, 1)

# forms save to backend
s = s.replace('push(f\'<form class="form reveal" data-meow-form><h3>',
              'use_collection("submissions")\n            push(f\'<form class="form reveal" data-meow-form="{_esc(parts[0] or "Contact us")}"><h3>', 1)
s = s.replace('push(f\'<form class="form newsletter reveal" data-meow-form>',
              'use_collection("submissions")\n            push(f\'<form class="form newsletter reveal" data-meow-form="newsletter">', 1)

app_words = (root / "src/app-words-py.txt").read_text().rstrip()
s = s.replace('        else:\n            warnings.append("unknown word: " + word)',
              app_words, 1)

# css root vars + app css, runtime script, spec return
s = s.replace("CSS = r'''\n  *{box-sizing:border-box}",
              "CSS = r'''\n  :root{--meow-card:__CARD__;--meow-line:__LINE__;--meow-bg:__BG__}\n  *{box-sizing:border-box}", 1)
s = s.replace('        "__CUSTOMCSS__": knob["custom_css"],',
              '        "__CUSTOMCSS__": (APP_CSS if spec["backend"] else "") + knob["custom_css"],', 1)
s = s.replace("<script>{PAGE_JS}</script>",
              "<script>{PAGE_JS}</script>\n{app_script}", 1)
s = s.replace('    page = f"""<!DOCTYPE html>',
              '    app_script = f"<script>{APP_RUNTIME}</script>" if spec["backend"] else ""\n    spec["title"] = title\n    page = f"""<!DOCTYPE html>', 1)
s = s.replace("    return page, warnings\n", "    return page, warnings, spec\n", 1)

s += '''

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
            "# " + spec["title"] + "\\n\\nMade with MeowScript. Deploy this folder on Vercel "
            "and the backend at /api/meow just works.\\nSet MEOW_ADMIN in your host settings "
            "to use the admin dashboard.\\nServerless data can reset on cold starts; "
            "run meow serve page.meow for a real SQLite database.\\n")
    return files, warnings
'''
p.write_text(s)
print("patched py", len(s))
