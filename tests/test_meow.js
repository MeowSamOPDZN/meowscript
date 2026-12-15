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

// full-stack: one line each, backend included
const { buildApp } = require("../meow.js");
const appSrc = [
  "title**Mega**", "template**social**", "auth**email**", "profile**yes**",
  "posts**yes**", "chat**general | Live**", "product**Tee | 699**", "cart**yes**",
  "poll**Best? | A, B**", "upload**yes**", "todo**yes**", "booking**Book**",
  "api**hello | Hi there**", "likes**yes**", "live**visitors**", "admin**yes**",
  "crud**notes | title, text**", "database**things**", "comments**yes**",
  "bot**Hi | price: free**", "map**Basti**", "pay**499 | Pro**", "livesearch**posts**"
].join("\n");
const appOut = compile(appSrc);
assert.deepStrictEqual(appOut.warnings, []);
assert.strictEqual(appOut.spec.backend, true);
for (const k of ["data-meow-auth", "data-meow-chat", "data-meow-cart", "data-meow-poll",
                 "data-meow-upload", "data-meow-admin", "data-add-cart", "Meow ="])
  assert.ok(appOut.html.includes(k), k);
const built = buildApp(appSrc);
assert.ok(built.files["api/meow.js"].includes("scryptSync"));
assert.ok(built.files["api/meow.js"].includes('"posts"'));
assert.ok(!compile("heading**hi**").html.includes("Meow ="));
for (const t of ["social", "dashboard", "school", "hotel", "music", "news", "gym",
                 "travel", "forum", "video", "clinic", "realestate", "jobs", "game"])
  assert.deepStrictEqual(compile("template**" + t + "**\nheading**x**").warnings, [], t);
console.log("full-stack ok");
