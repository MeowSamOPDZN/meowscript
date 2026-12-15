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
