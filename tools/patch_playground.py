import json, pathlib
root = pathlib.Path.home() / "workspace/meowscript"
p = root / "index.html"
s = p.read_text()
if "data-example=\"mega\"" in s:
    print("already"); raise SystemExit

s = s.replace("Professional websites, easy words. Pick a template like",
              "Full-stack apps, easy words. Auth, database, chat, shop and backend - one line each. Pick a template like", 1)
s = s.replace('<div class="bar">\n  <select id="insert">',
"""<div class="bar"><span class="lbl">Full-stack apps (backend included):</span>
  <button data-example="mega">🚀 Mega app 23 lines</button>
  <button data-example="shopapp">🛒 Shop + cart</button>
  <button data-example="chatapp">💬 Chat app</button>
  <button data-example="socialapp">📱 Social app</button>
  <button data-example="blogapp">✍️ Blog + comments</button>
  <button data-example="todoapp">✅ Todo app</button>
  <button data-example="bookingapp">📅 Booking app</button>
</div>
<div class="bar">
  <select id="insert">""", 1)
s = s.replace('<button id="download" class="hot">Download my page</button>',
              '<button id="download" class="hot">Download my page</button>\n  <button id="downloadapp" class="hot">Download full-stack app</button>', 1)
s = s.replace('<option value="Custom CSS">+ Custom CSS</option>',
"""<option value="Custom CSS">+ Custom CSS</option>
    <option value="Auth">+ Login / signup</option>
    <option value="Posts">+ Posts + database</option>
    <option value="Chat">+ Realtime chat</option>
    <option value="Cart">+ Cart + checkout</option>
    <option value="Poll">+ Poll</option>
    <option value="Upload">+ Photo upload</option>
    <option value="Todo">+ Todo list</option>
    <option value="Booking">+ Booking form</option>
    <option value="Admin">+ Admin dashboard</option>
    <option value="Bot">+ Help bot</option>
    <option value="API">+ API endpoint</option>""", 1)

apps = {"mega": "mega-app.meow", "shopapp": "shop-app.meow", "chatapp": "chat-app.meow",
        "socialapp": "social-app.meow", "blogapp": "blog-app.meow",
        "todoapp": "todo-app.meow", "bookingapp": "booking-app.meow"}
inject = "\n// full-stack examples, backend included\n"
for key, fname in apps.items():
    inject += f"examples[{json.dumps(key)}] = {json.dumps((root/'examples'/fname).read_text())};\n"
inject += """
Object.assign(snippets, {
  "Auth": "auth**email**",
  "Posts": "posts**yes**",
  "Chat": "chat**general | Live chat**",
  "Cart": "product**Cool Shoes | \\u20b9999**\\ncart**yes**",
  "Poll": "poll**Best pet? | Cat, Dog, Fish**",
  "Upload": "upload**Share a photo**",
  "Todo": "todo**yes**",
  "Booking": "booking**Book a table**",
  "Admin": "admin**yes**",
  "Bot": "bot**Hi! Ask me | price: Free to start; hours: 9 to 9**",
  "API": "api**hello | Hello from my backend**"
});
docs.push(
  ["auth**email**", "Login + signup with real accounts and hashed passwords"],
  ["profile**yes**", "Shows who is logged in"],
  ["posts**yes** / feed**yes**", "Post feed with database, search and delete"],
  ["crud**notes | title, text**", "Any database table with add/list/search/delete UI"],
  ["database**things**", "Create a database collection"],
  ["api**hello | Hi!**", "Your own API endpoint at /api/meow"],
  ["chat**general | Live chat**", "Realtime chat room, updates every 2 seconds"],
  ["cart**yes**", "Cart + checkout. Products get Add to cart buttons"],
  ["pay**499 | Pro plan**", "Pay button that saves an order"],
  ["upload**Share a photo**", "Photo upload with gallery"],
  ["poll**Best? | Cat, Dog**", "Voting poll with live results"],
  ["todo**yes** / notes**yes** / comments**yes**", "Saved lists, one line each"],
  ["booking**Book a table**", "Booking form saved to backend"],
  ["admin**yes**", "Admin dashboard for all your data"],
  ["likes**yes** / live**visitors**", "Like counter and visit counter"],
  ["bot**Hi | price: free**", "Help bot that answers from your rules"],
  ["map**Basti, India**", "Live map embed"],
  ["livesearch**posts**", "Live search over a database collection"],
  ["backend**yes**", "Turn the backend on by itself"],
  ["template**social**", "More looks: social, dashboard, school, hotel, music, news, gym, travel, forum, video, clinic, realestate, jobs, game"]
);
document.getElementById("downloadapp").addEventListener("click", () => {
  const app = buildApp(codeEl.value);
  const save = (name, text) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = name; a.click();
  };
  save("index.html", app.files["index.html"]);
  if (app.files["api/meow.js"]) setTimeout(() => save("meow.js", app.files["api/meow.js"]), 400);
  warn.textContent = app.files["api/meow.js"]
    ? "Saved index.html + meow.js. Put meow.js in an api folder, deploy on Vercel, backend live."
    : "No app words yet, so just the page. Add auth**email** or chat**general** for a backend.";
});
"""
s = s.replace("const codeEl = document.getElementById(\"code\");", inject + "\nconst codeEl = document.getElementById(\"code\");", 1)
s = s.replace("<p><code>pip install meowscript</code> then <code>meow page.meow</code> makes <code>page.html</code></p>",
              "<p><code>pip install meowscript</code> then <code>meow page.meow</code> makes <code>page.html</code>, "
              "<code>meow app page.meow</code> makes a full-stack folder with backend, "
              "<code>meow serve page.meow</code> runs it with a real SQLite database.</p>", 1)
p.write_text(s)
print("playground patched", len(s))
