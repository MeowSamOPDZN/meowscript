// run: node tests/test_meow.js
const fs = require("fs");
const assert = require("assert");
const { compile } = require("../meow.js");

for (const f of fs.readdirSync(__dirname + "/../examples").filter(f => f.endsWith(".meow"))) {
  const out = compile(fs.readFileSync(__dirname + "/../examples/" + f, "utf8"));
  assert.deepStrictEqual(out.warnings, [], f);
  assert.ok(out.html.includes("<!DOCTYPE html>"), f);
}

// every pro component renders
const src = [
  "template**modal**", "nav**A | Home # | Start #**", "hero**Hi | Yo | Go | #**",
  "feature**Fast | blink**", "price**Pro ⭐ | 499 | All | Buy | #**",
  "faq**Q? | A**", "modal**Open | T | X**", "form**C | Name, Email | Send**",
  "tab**One | a**", "tab**Two | b**", "stat**10k | users**",
  "review**Great | Sam**", "product**Shoes | 999**", "countdown**2027-01-01**",
  "footer**A | hi | Home #**"
].join("\n");
const out = compile(src);
assert.deepStrictEqual(out.warnings, []);
for (const k of ["nav", "hero", "price-card", "details", "dialog", "form", "tab-btn", "countdown", "footer"])
  assert.ok(out.html.includes(k), k);

// safety: no script injection, no javascript links
assert.ok(!compile("heading**<script>alert(1)</script>**").html.includes("<script>alert"));
assert.ok(!compile("button**x | javascript:alert(1)**").html.includes("javascript:"));

// unknown words warn, never crash
assert.ok(compile("nope**x**").warnings.length === 1);
assert.ok(compile("template**nope**").warnings.length === 1);

console.log("all js tests pass");

// fine control for masters
const fine = compile([
  "template**saas**", "gap**30**", "columns**3**", "anim**zoom**", "hover**glow**",
  "gradient**#111111, #333333**", "css**.hero h1{letter-spacing:-3px}**",
  "class**my-hero**", "id**top**", "hero**Hi | Yo | Go | #**",
  "row****", "col****", "heading**Left**", "end****",
  "col****", "card**A | b**", "end****", "end****",
  "box****", "text**boxed**", "end****",
  "grid**2**", "card**x | y**", "end****"
].join("\n"));
assert.deepStrictEqual(fine.warnings, []);
for (const k of ["row-flex", "col-flex", "my-hero", "letter-spacing", "repeat(3,1fr)", "box"])
  assert.ok(fine.html.includes(k), k);
assert.ok(!compile("css**</style><script>x</script>**").html.includes("<script>x"));
console.log("fine control ok");

// modal.com homepage pieces
const modalish = compile([
  "template**modal**",
  "banner**Model APIs are live | Learn more | #**",
  "nav**\u25c6 Modal | Product # | Get started #**",
  "hero**Building blocks\\nfor ~production AI~ | Cloud infra | Get started | # | Contact us | #**",
  "dotart**cube, layers, paw, blob**",
  "logos**Linear, LEGORA, DOORDASH**",
  "button**Go | # | white**", "ghost**More | # | dark**"
].join("\n"));
assert.deepStrictEqual(modalish.warnings, []);
for (const k of ["banner-track","logo-mark","dotart-grid","accent","btn white","btn dark","production AI"])
  assert.ok(modalish.html.includes(k), k);
assert.ok(compile("dotart**nope**").warnings.length === 1);
console.log("modal homepage ok");
