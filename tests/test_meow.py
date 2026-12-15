# run: python3 tests/test_meow.py
import glob
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "python"))
from meowscript import compile

for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), "..", "examples", "*.meow"))):
    html, warnings = compile(open(f).read())
    assert warnings == [], (f, warnings)
    assert "<!DOCTYPE html>" in html and "__ACC__" not in html and "${" not in html, f

src = "\n".join([
    "template**saas**", "nav**A | Home # | Start #**", "hero**Hi | Yo | Go | #**",
    "feature**Fast | blink**", "price**Pro ⭐ | 499 | All | Buy | #**",
    "faq**Q? | A**", "modal**Open | T | X**", "form**C | Name, Email | Send**",
    "tab**One | a**", "tab**Two | b**", "footer**A | hi | Home #**",
])
html, warnings = compile(src)
assert warnings == []
for k in ["nav", "hero", "price-card", "details", "dialog", "form", "tab-btn", "footer"]:
    assert k in html, k

assert "<script>alert" not in compile("heading**<script>alert(1)</script>**")[0]
assert "javascript:" not in compile("button**x | javascript:alert(1)**")[0]
assert len(compile("nope**x**")[1]) == 1

print("all python tests pass")

fine, warnings = compile("\n".join([
    "template**saas**", "gap**30**", "columns**3**", "anim**zoom**", "hover**glow**",
    "gradient**#111111, #333333**", "css**.hero h1{letter-spacing:-3px}**",
    "row****", "col****", "heading**Left**", "end****", "end****",
    "box****", "text**boxed**", "end****",
]))
assert warnings == []
for k in ["row-flex", "col-flex", "letter-spacing", "repeat(3,1fr)", "__KNOB", "__GAP__"]:
    assert (k in fine) == (not k.startswith("__")), k
assert "<script>x" not in compile("css**</style><script>x</script>**")[0]
print("fine control ok")

modalish, warnings = compile("\n".join([
    "template**modal**",
    "banner**Model APIs are live | Learn more | #**",
    "nav**\u25c6 Modal | Product # | Get started #**",
    "hero**Building blocks\\nfor ~production AI~ | Cloud infra | Get started | # | Contact us | #**",
    "dotart**cube, layers, paw, blob**",
    "logos**Linear, LEGORA, DOORDASH**",
    "button**Go | # | white**", "ghost**More | # | dark**",
]))
assert warnings == [], warnings
for k in ["banner-track", "logo-mark", "dotart-grid", "accent", "btn white", "btn dark"]:
    assert k in modalish, k
assert len(compile("dotart**nope**")[1]) == 1
print("modal homepage ok")

# full-stack: one line each, backend included
from meowscript import build_app
app_src = "\n".join([
    "title**Mega**", "template**social**", "auth**email**", "profile**yes**",
    "posts**yes**", "chat**general | Live**", "product**Tee | 699**", "cart**yes**",
    "poll**Best? | A, B**", "upload**yes**", "todo**yes**", "booking**Book**",
    "api**hello | Hi there**", "likes**yes**", "live**visitors**", "admin**yes**",
    "crud**notes | title, text**", "database**things**", "comments**yes**",
    "bot**Hi | price: free**", "map**Basti**", "pay**499 | Pro**", "livesearch**posts**",
])
page, warnings = compile(app_src)
assert warnings == [], warnings
for k in ["data-meow-auth", "data-meow-chat", "data-meow-cart", "data-meow-poll",
          "data-meow-upload", "data-meow-admin", "data-add-cart"]:
    assert k in page, k
files, warnings = build_app(app_src)
assert warnings == [] and "scryptSync" in files["api/meow.js"]
for t in ["social", "dashboard", "school", "hotel", "music", "news", "gym",
          "travel", "forum", "video", "clinic", "realestate", "jobs", "game"]:
    assert compile(f"template**{t}**\nheading**x**")[1] == [], t

# python backend with real sqlite
import tempfile
from meowscript.server import Store
store = Store(os.path.join(tempfile.mkdtemp(), "t.db"),
              {"title": "T", "collections": ["posts"], "custom": {"hello": "hi"}})
code, out = store.handle({"action": "signup", "name": "Sam",
                          "email": "sam@test.com", "password": "secret1"}, {})
assert code == 200, out
auth = {"authorization": "Bearer " + out["token"]}
code, out = store.handle({"action": "create", "collection": "posts",
                          "data": {"title": "Hi"}}, auth)
assert code == 200 and out["item"]["by"] == "Sam"
code, out = store.handle({"action": "list", "collection": "posts"}, {})
assert len(out["items"]) == 1
assert store.handle({"action": "custom", "name": "hello"}, {})[1]["message"] == "hi"
assert store.handle({"action": "login", "email": "sam@test.com", "password": "wrong1"}, {})[0] == 401
print("full-stack ok")
