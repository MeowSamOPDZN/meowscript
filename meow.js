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
  app: { theme: "blue", bg: "#f2f7ff", fg: "#0b1f3a", accent: "#2563eb", accent2: "#06b6d4", card: "#ffffff", muted: "#5b7290", line: "#dbeafe", font: "inter", radius: "26px", hero: "center" },
  social: { theme: "dark", bg: "#0f0f14", fg: "#f4f4f8", accent: "#7c5cff", accent2: "#ff5c8a", card: "#1a1a24", muted: "#a0a0b4", line: "#2a2a3a", font: "inter", radius: "20px", hero: "center", narrow: true },
  dashboard: { theme: "blue", bg: "#f4f6fb", fg: "#101828", accent: "#175cd3", accent2: "#12b76a", card: "#ffffff", muted: "#667085", line: "#e4e7ec", font: "inter", radius: "14px", hero: "left" },
  school: { theme: "light", bg: "#fffdf5", fg: "#263238", accent: "#f59e0b", accent2: "#3b82f6", card: "#ffffff", muted: "#607d8b", line: "#fde9c8", font: "round", radius: "24px", hero: "center" },
  hotel: { theme: "dark", bg: "#101418", fg: "#f2ede4", accent: "#c9a45c", accent2: "#7a5c2e", card: "#1a2027", muted: "#b0a894", line: "#2c333c", font: "serif", radius: "10px", hero: "center" },
  music: { theme: "dark", bg: "#12081c", fg: "#f6efff", accent: "#a855f7", accent2: "#ec4899", card: "#20102f", muted: "#b8a3d9", line: "#37204d", font: "poppins", radius: "24px", hero: "center", glow: true },
  news: { theme: "light", bg: "#ffffff", fg: "#111111", accent: "#c81e1e", accent2: "#111111", card: "#fafafa", muted: "#5f5f5f", line: "#e5e5e5", font: "serif", radius: "6px", hero: "left", narrow: true },
  gym: { theme: "dark", bg: "#0c0d0c", fg: "#f2f5f0", accent: "#84cc16", accent2: "#f97316", card: "#171a16", muted: "#a3ad9f", line: "#2a2f28", font: "space", radius: "16px", hero: "left" },
  travel: { theme: "blue", bg: "#f2fbff", fg: "#0c2d3d", accent: "#0891b2", accent2: "#f59e0b", card: "#ffffff", muted: "#5b7d8c", line: "#d6eef7", font: "poppins", radius: "22px", hero: "center" },
  forum: { theme: "light", bg: "#f6f7f9", fg: "#1c2430", accent: "#2563eb", accent2: "#7c3aed", card: "#ffffff", muted: "#64748b", line: "#e2e8f0", font: "inter", radius: "14px", hero: "left", narrow: true },
  video: { theme: "dark", bg: "#0a0a0a", fg: "#f5f5f5", accent: "#ef4444", accent2: "#f97316", card: "#171717", muted: "#a3a3a3", line: "#2b2b2b", font: "inter", radius: "16px", hero: "left" },
  clinic: { theme: "green", bg: "#f4fbf8", fg: "#12362b", accent: "#0e9f6e", accent2: "#0ea5e9", card: "#ffffff", muted: "#5c7a6e", line: "#d3efe2", font: "inter", radius: "20px", hero: "center" },
  realestate: { theme: "light", bg: "#faf8f4", fg: "#22201c", accent: "#b45309", accent2: "#166534", card: "#ffffff", muted: "#7c766a", line: "#ece4d6", font: "poppins", radius: "16px", hero: "center" },
  jobs: { theme: "blue", bg: "#f7faff", fg: "#12263a", accent: "#0b66c3", accent2: "#00a86b", card: "#ffffff", muted: "#5d7488", line: "#dcebf7", font: "inter", radius: "16px", hero: "center" },
  game: { theme: "dark", bg: "#0d0a1f", fg: "#efeaff", accent: "#22d3ee", accent2: "#e879f9", card: "#1a1433", muted: "#aaa0d6", line: "#2e2560", font: "space", radius: "18px", hero: "center", glow: true }
};

const fonts = {
  inter: ["Inter", "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap"],
  poppins: ["Poppins", "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap"],
  space: ["'Space Grotesk'", "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap"],
  serif: ["Georgia", ""],
  round: ["'Nunito'", "https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&display=swap"]
};

// app runtime, backend and styles live in src/ and get baked in here
const APP_RUNTIME = "// MeowScript app runtime: talks to /api/meow when deployed,\n// falls back to this browser's storage in the playground or a plain file\n(function () {\n  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return this[k] || null; } },\n                set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { this[k] = v; } } };\n  var local = null, online = null;\n  function localDb() {\n    if (!local) { try { local = JSON.parse(store.get(\"meow_db\") || \"{}\"); } catch (e) { local = {}; } }\n    local.users = local.users || []; local.items = local.items || {};\n    return local;\n  }\n  function saveLocal() { store.set(\"meow_db\", JSON.stringify(local)); }\n  function esc(s) { return String(s == null ? \"\" : s).replace(/&/g, \"&amp;\").replace(/</g, \"&lt;\").replace(/>/g, \"&gt;\").replace(/\"/g, \"&quot;\"); }\n  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }\n  function token() { return store.get(\"meow_token\") || \"\"; }\n  function me() { try { return JSON.parse(store.get(\"meow_user\") || \"null\"); } catch (e) { return null; } }\n  function toast(msg) {\n    var t = document.createElement(\"div\"); t.className = \"meow-toast\"; t.textContent = msg;\n    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200);\n  }\n\n  // same actions the real backend understands, done locally as a demo\n  function localApi(action, data) {\n    var db = localDb(), col = data.collection || \"submissions\";\n    db.items[col] = db.items[col] || [];\n    if (action === \"signup\" || action === \"login\") {\n      var email = (data.email || \"\").toLowerCase();\n      var found = db.users.filter(function (u) { return u.email === email; })[0];\n      if (action === \"signup\") {\n        if (found) return Promise.reject(new Error(\"That email already has an account, log in\"));\n        found = { id: uid(), name: data.name || email.split(\"@\")[0], email: email, pass: data.password };\n        db.users.push(found); saveLocal();\n      } else if (!found || found.pass !== data.password) return Promise.reject(new Error(\"Wrong email or password\"));\n      var user = { id: found.id, name: found.name, email: found.email };\n      store.set(\"meow_token\", \"local-\" + found.id); store.set(\"meow_user\", JSON.stringify(user));\n      return Promise.resolve({ user: user, token: \"local-\" + found.id, local: true });\n    }\n    if (action === \"create\") {\n      var item = Object.assign({ id: uid(), at: Date.now(), by: me() ? me().name : \"guest\" }, data.data || {});\n      db.items[col].unshift(item); saveLocal();\n      return Promise.resolve({ item: item, local: true });\n    }\n    if (action === \"list\") return Promise.resolve({ items: db.items[col].slice(0, 200), local: true });\n    if (action === \"delete\") {\n      db.items[col] = db.items[col].filter(function (i) { return i.id !== data.id; }); saveLocal();\n      return Promise.resolve({ ok: true, local: true });\n    }\n    if (action === \"update\") {\n      db.items[col].forEach(function (i) { if (i.id === data.id) Object.assign(i, data.data || {}); }); saveLocal();\n      return Promise.resolve({ ok: true, local: true });\n    }\n    if (action === \"like\") {\n      var row = db.items.likes && db.items.likes[0];\n      if (!db.items.likes) db.items.likes = [];\n      row = db.items.likes[0] || { id: \"likes\", count: 0 };\n      row.count++; db.items.likes = [row]; saveLocal();\n      return Promise.resolve({ count: row.count, local: true });\n    }\n    if (action === \"hit\") {\n      if (!db.items.hits) db.items.hits = [];\n      var h = db.items.hits[0] || { id: \"hits\", count: 0 };\n      h.count++; db.items.hits = [h]; saveLocal();\n      return Promise.resolve({ count: h.count, local: true });\n    }\n    if (action === \"admin\") {\n      var all = {}; Object.keys(db.items).forEach(function (k) { all[k] = db.items[k]; });\n      return Promise.resolve({ collections: all, users: db.users.length, local: true });\n    }\n    return Promise.resolve({ ok: true, local: true });\n  }\n\n  function api(action, data) {\n    data = data || {};\n    if (online === false) return localApi(action, data);\n    return fetch(\"/api/meow\", {\n      method: \"POST\", headers: { \"Content-Type\": \"application/json\", \"Authorization\": \"Bearer \" + token() },\n      body: JSON.stringify(Object.assign({ action: action }, data))\n    }).then(function (r) {\n      if (r.status === 404 || r.status === 405) { online = false; return localApi(action, data); }\n      return r.json().then(function (j) {\n        online = true;\n        if (!r.ok) throw new Error(j.error || \"Something went wrong\");\n        return j;\n      });\n    }).catch(function (e) {\n      if (online === null && !/email|password|account|admin/i.test(e.message)) { online = false; return localApi(action, data); }\n      throw e;\n    });\n  }\n  window.Meow = { api: api, me: me, toast: toast };\n\n  function fieldsOf(el) { return (el.dataset.fields || \"title,text\").split(\",\").map(function (s) { return s.trim(); }).filter(Boolean); }\n  function itemHtml(item, fields, canDelete) {\n    var main = fields.map(function (f) {\n      if (!item[f]) return \"\";\n      if (/^data:image/.test(item[f])) return '<img class=\"meow-item-img\" src=\"' + esc(item[f]) + '\" alt=\"\">';\n      return f === fields[0] ? \"<strong>\" + esc(item[f]) + \"</strong>\" : \"<p>\" + esc(item[f]) + \"</p>\";\n    }).join(\"\");\n    var when = item.at ? new Date(item.at).toLocaleString() : \"\";\n    return '<div class=\"card meow-item\">' + main + '<p class=\"small\">' + esc(item.by || \"\") + (when ? \" \u00b7 \" + esc(when) : \"\") + \"</p>\" +\n      (canDelete ? '<button class=\"meow-del\" data-id=\"' + esc(item.id) + '\">Delete</button>' : \"\") + \"</div>\";\n  }\n\n  // generic live list with an add form: posts, todo, comments, crud, feed\n  document.querySelectorAll(\"[data-meow-list]\").forEach(function (box) {\n    var col = box.dataset.meowList, fields = fieldsOf(box), listEl = box.querySelector(\".meow-items\");\n    var form = box.querySelector(\"form\");\n    function render() {\n      api(\"list\", { collection: col }).then(function (r) {\n        listEl.innerHTML = r.items.length ? r.items.map(function (i) { return itemHtml(i, fields, true); }).join(\"\")\n          : '<p class=\"small\">Nothing here yet. Be the first.</p>';\n        listEl.querySelectorAll(\".meow-del\").forEach(function (b) {\n          b.onclick = function () { api(\"delete\", { collection: col, id: b.dataset.id }).then(render); };\n        });\n      }).catch(function (e) { listEl.innerHTML = '<p class=\"small\">' + esc(e.message) + \"</p>\"; });\n    }\n    if (form) form.onsubmit = function (e) {\n      e.preventDefault();\n      var data = {};\n      fields.forEach(function (f) { var inp = form.querySelector('[name=\"' + f + '\"]'); if (inp) data[f] = inp.value.trim(); });\n      if (box.dataset.done !== undefined) data.done = \"no\";\n      api(\"create\", { collection: col, data: data }).then(function () { form.reset(); toast(\"Saved\"); render(); })\n        .catch(function (err) { toast(err.message); });\n    };\n    var search = box.querySelector(\"[data-meow-filter]\");\n    if (search) search.oninput = function () {\n      var q = search.value.toLowerCase();\n      listEl.querySelectorAll(\".meow-item\").forEach(function (c) {\n        c.style.display = c.textContent.toLowerCase().includes(q) ? \"\" : \"none\";\n      });\n    };\n    render();\n    if (box.dataset.live !== undefined) setInterval(render, 4000);\n  });\n\n  // auth: one box, login and signup\n  document.querySelectorAll(\"[data-meow-auth]\").forEach(function (box) {\n    var form = box.querySelector(\"form\"), who = box.querySelector(\".meow-who\"), mode = \"signup\";\n    function show() {\n      var u = me();\n      form.hidden = !!u; who.hidden = !u;\n      if (u) who.innerHTML = \"\ud83d\udc4b Hi <strong>\" + esc(u.name) + \"</strong> (\" + esc(u.email) + ') <button class=\"btn ghost small-btn\" type=\"button\">Log out</button>';\n      var out = who.querySelector(\"button\");\n      if (out) out.onclick = function () { store.set(\"meow_token\", \"\"); store.set(\"meow_user\", \"null\"); show(); toast(\"Logged out\"); };\n      document.querySelectorAll(\"[data-meow-profile]\").forEach(function (p) {\n        p.innerHTML = u ? \"\ud83d\udc64 <strong>\" + esc(u.name) + \"</strong> \u00b7 \" + esc(u.email) : \"\ud83d\udc64 Not logged in yet\";\n      });\n    }\n    box.querySelectorAll(\"[data-auth-mode]\").forEach(function (b) {\n      b.onclick = function () {\n        mode = b.dataset.authMode;\n        box.querySelector(\"[data-auth-title]\").textContent = mode === \"signup\" ? \"Create your account\" : \"Welcome back\";\n        box.querySelector(\"[name=name]\").closest(\"label\").style.display = mode === \"signup\" ? \"\" : \"none\";\n      };\n    });\n    form.onsubmit = function (e) {\n      e.preventDefault();\n      var d = { name: form.name.value.trim(), email: form.email.value.trim(), password: form.password.value };\n      api(mode, d).then(function (r) {\n        store.set(\"meow_token\", r.token); store.set(\"meow_user\", JSON.stringify(r.user));\n        show(); toast(mode === \"signup\" ? \"Account made \ud83c\udf89\" : \"Welcome back \ud83c\udf89\");\n      }).catch(function (err) { toast(err.message); });\n    };\n    show();\n  });\n  document.querySelectorAll(\"[data-meow-profile]\").forEach(function (p) {\n    var u = me(); p.innerHTML = u ? \"\ud83d\udc64 <strong>\" + esc(u.name) + \"</strong> \u00b7 \" + esc(u.email) : \"\ud83d\udc64 Not logged in yet\";\n  });\n\n  // realtime chat room, polls every 2 seconds\n  document.querySelectorAll(\"[data-meow-chat]\").forEach(function (box) {\n    var room = \"chat_\" + box.dataset.meowChat, log = box.querySelector(\".meow-chat-log\"), form = box.querySelector(\"form\");\n    var last = \"\";\n    function render() {\n      api(\"list\", { collection: room }).then(function (r) {\n        var html = r.items.slice().reverse().map(function (m) {\n          return '<div class=\"meow-msg\"><strong>' + esc(m.by || \"guest\") + \"</strong> \" + esc(m.text || \"\") + \"</div>\";\n        }).join(\"\");\n        if (html !== last) { last = html; log.innerHTML = html || '<p class=\"small\">No messages yet. Say hi.</p>'; log.scrollTop = log.scrollHeight; }\n      }).catch(function () {});\n    }\n    form.onsubmit = function (e) {\n      e.preventDefault();\n      var text = form.text.value.trim(); if (!text) return;\n      form.reset();\n      api(\"create\", { collection: room, data: { text: text } }).then(render).catch(function (err) { toast(err.message); });\n    };\n    render(); setInterval(render, 2000);\n  });\n\n  // cart plus checkout\n  var cart = [];\n  try { cart = JSON.parse(store.get(\"meow_cart\") || \"[]\"); } catch (e) { cart = []; }\n  function money(n) { return \"\u20b9\" + n.toLocaleString(\"en-IN\"); }\n  function cartTotal() { return cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0); }\n  function drawCart() {\n    document.querySelectorAll(\"[data-meow-cart]\").forEach(function (box) {\n      var rows = box.querySelector(\".meow-cart-rows\"), total = box.querySelector(\".meow-cart-total\");\n      rows.innerHTML = cart.length ? cart.map(function (i, ix) {\n        return '<div class=\"meow-cart-row\"><span>' + esc(i.name) + \" \u00d7 \" + i.qty + \"</span><strong>\" + money(i.price * i.qty) +\n          '</strong><button type=\"button\" data-rm=\"' + ix + '\">\u2715</button></div>';\n      }).join(\"\") : '<p class=\"small\">Cart is empty.</p>';\n      total.textContent = \"Total: \" + money(cartTotal());\n      rows.querySelectorAll(\"[data-rm]\").forEach(function (b) {\n        b.onclick = function () { cart.splice(+b.dataset.rm, 1); store.set(\"meow_cart\", JSON.stringify(cart)); drawCart(); };\n      });\n    });\n    document.querySelectorAll(\"[data-cart-count]\").forEach(function (el) {\n      el.textContent = cart.reduce(function (s, i) { return s + i.qty; }, 0);\n    });\n  }\n  document.querySelectorAll(\"[data-add-cart]\").forEach(function (b) {\n    b.onclick = function () {\n      var name = b.dataset.addCart, price = parseFloat(b.dataset.price) || 0;\n      var found = cart.filter(function (i) { return i.name === name; })[0];\n      if (found) found.qty++; else cart.push({ name: name, price: price, qty: 1 });\n      store.set(\"meow_cart\", JSON.stringify(cart)); drawCart(); toast(name + \" added to cart \ud83d\uded2\");\n    };\n  });\n  document.querySelectorAll(\"[data-meow-checkout]\").forEach(function (form) {\n    form.onsubmit = function (e) {\n      e.preventDefault();\n      if (!cart.length) { toast(\"Cart is empty\"); return; }\n      var data = { name: form.name.value.trim(), phone: form.phone.value.trim(), address: form.address.value.trim(),\n                   items: cart.map(function (i) { return i.name + \" x\" + i.qty; }).join(\", \"), total: money(cartTotal()) };\n      api(\"create\", { collection: \"orders\", data: data }).then(function () {\n        cart = []; store.set(\"meow_cart\", \"[]\"); drawCart(); form.reset();\n        toast(\"Order placed \ud83c\udf89 We will call you to confirm.\");\n      }).catch(function (err) { toast(err.message); });\n    };\n  });\n  drawCart();\n\n  // pay button: makes an order (connect a real gateway later for money)\n  document.querySelectorAll(\"[data-meow-pay]\").forEach(function (b) {\n    b.onclick = function () {\n      api(\"create\", { collection: \"orders\", data: { items: b.dataset.meowPay, total: b.dataset.price || \"\" } })\n        .then(function () { toast(\"Order saved \ud83c\udf89\"); }).catch(function (e) { toast(e.message); });\n    };\n  });\n\n  // poll with live results\n  document.querySelectorAll(\"[data-meow-poll]\").forEach(function (box) {\n    var opts = box.dataset.options.split(\",\").map(function (s) { return s.trim(); });\n    function render() {\n      api(\"list\", { collection: \"polls\" }).then(function (r) {\n        var votes = r.items.filter(function (i) { return i.poll === box.dataset.meowPoll; });\n        box.querySelector(\".meow-poll-results\").innerHTML = opts.map(function (o) {\n          var n = votes.filter(function (v) { return v.choice === o; }).length;\n          var pct = votes.length ? Math.round(n * 100 / votes.length) : 0;\n          return '<div class=\"progress\"><div class=\"progress-top\"><span>' + esc(o) + \"</span><span>\" + n + \" (\" + pct + '%)</span></div><div class=\"bar\"><i style=\"width:' + pct + '%\"></i></div></div>';\n        }).join(\"\") + '<p class=\"small\">' + votes.length + \" votes</p>\";\n      }).catch(function () {});\n    }\n    box.querySelectorAll(\"[data-vote]\").forEach(function (b) {\n      b.onclick = function () {\n        api(\"create\", { collection: \"polls\", data: { poll: box.dataset.meowPoll, choice: b.dataset.vote } })\n          .then(function () { toast(\"Vote counted\"); render(); });\n      };\n    });\n    render();\n  });\n\n  // upload photos, preview plus save\n  document.querySelectorAll(\"[data-meow-upload]\").forEach(function (box) {\n    var input = box.querySelector(\"input[type=file]\"), grid = box.querySelector(\".meow-items\");\n    function render() {\n      api(\"list\", { collection: \"uploads\" }).then(function (r) {\n        grid.innerHTML = r.items.map(function (i) {\n          return '<figure><img src=\"' + esc(i.image) + '\" alt=\"\"><figcaption>' + esc(i.by || \"\") + \"</figcaption></figure>\";\n        }).join(\"\") || '<p class=\"small\">No photos yet.</p>';\n      }).catch(function () {});\n    }\n    input.onchange = function () {\n      var file = input.files[0]; if (!file) return;\n      if (file.size > 900000) { toast(\"Photo too big, keep it under 900KB\"); return; }\n      var reader = new FileReader();\n      reader.onload = function () {\n        api(\"create\", { collection: \"uploads\", data: { image: reader.result } })\n          .then(function () { toast(\"Photo uploaded \ud83c\udf89\"); render(); }).catch(function (e) { toast(e.message); });\n      };\n      reader.readAsDataURL(file);\n    };\n    render();\n  });\n\n  // like button and visitor counter\n  document.querySelectorAll(\"[data-meow-like]\").forEach(function (b) {\n    api(\"list\", { collection: \"likes\" }).then(function (r) {\n      b.querySelector(\"span\").textContent = r.items[0] ? r.items[0].count : 0;\n    }).catch(function () {});\n    b.onclick = function () {\n      api(\"like\", {}).then(function (r) { b.querySelector(\"span\").textContent = r.count; });\n    };\n  });\n  document.querySelectorAll(\"[data-meow-live]\").forEach(function (el) {\n    api(\"hit\", {}).then(function (r) { el.textContent = r.count; }).catch(function () { el.textContent = \"1\"; });\n  });\n\n  // simple FAQ bot\n  document.querySelectorAll(\"[data-meow-bot]\").forEach(function (box) {\n    var log = box.querySelector(\".meow-chat-log\"), form = box.querySelector(\"form\");\n    var rules = {};\n    (box.dataset.rules || \"\").split(\";\").forEach(function (r) {\n      var bits = r.split(\":\"); if (bits.length > 1) rules[bits[0].trim().toLowerCase()] = bits.slice(1).join(\":\").trim();\n    });\n    function say(who, text) {\n      log.innerHTML += '<div class=\"meow-msg\"><strong>' + esc(who) + \"</strong> \" + esc(text) + \"</div>\";\n      log.scrollTop = log.scrollHeight;\n    }\n    say(\"Bot\", box.dataset.meowBot || \"Hi! Ask me anything.\");\n    form.onsubmit = function (e) {\n      e.preventDefault();\n      var q = form.text.value.trim(); if (!q) return;\n      say(\"You\", q); form.reset();\n      var hit = Object.keys(rules).filter(function (k) { return q.toLowerCase().includes(k); })[0];\n      setTimeout(function () { say(\"Bot\", hit ? rules[hit] : \"Good question. A human will reply soon, or try asking about \" + (Object.keys(rules).join(\", \") || \"us\") + \".\"); }, 350);\n    };\n  });\n\n  // admin dashboard\n  document.querySelectorAll(\"[data-meow-admin]\").forEach(function (box) {\n    var out = box.querySelector(\".meow-admin-out\"), form = box.querySelector(\"form\");\n    form.onsubmit = function (e) {\n      e.preventDefault();\n      fetch(\"/api/meow\", { method: \"POST\", headers: { \"Content-Type\": \"application/json\", \"x-meow-admin\": form.key.value },\n        body: JSON.stringify({ action: \"admin\" }) })\n        .then(function (r) { if (!r.ok) throw new Error(\"no\"); return r.json(); })\n        .catch(function () { return localApi(\"admin\", {}); })\n        .then(function (r) {\n          var html = '<p class=\"small\">' + (r.local ? \"Demo data from this browser\" : \"Live backend data\") + \" \u00b7 \" + r.users + \" users</p>\";\n          Object.keys(r.collections).forEach(function (k) {\n            html += \"<h3>\" + esc(k) + \" (\" + r.collections[k].length + \")</h3>\" +\n              r.collections[k].slice(0, 30).map(function (i) {\n                return '<div class=\"card meow-item\"><p>' + esc(Object.keys(i).filter(function (f) { return f !== \"image\"; })\n                  .map(function (f) { return f + \": \" + i[f]; }).join(\" \u00b7 \")) + \"</p></div>\";\n              }).join(\"\");\n          });\n          out.innerHTML = html || '<p class=\"small\">Nothing yet.</p>';\n        });\n    };\n  });\n\n  // normal forms and newsletter save to the backend too\n  document.querySelectorAll(\"[data-meow-form]\").forEach(function (f) {\n    f.onsubmit = function (e) {\n      e.preventDefault();\n      var data = { form: f.dataset.meowForm || \"form\" };\n      f.querySelectorAll(\"input,textarea,select\").forEach(function (inp) {\n        if (inp.name || inp.placeholder) data[inp.name || inp.placeholder] = inp.value;\n      });\n      api(\"create\", { collection: f.dataset.collection || \"submissions\", data: data })\n        .then(function () {\n          var ok = f.querySelector(\".form-ok\"); if (ok) ok.hidden = false;\n          f.reset(); toast(\"Sent \ud83c\udf89\");\n        }).catch(function (err) { toast(err.message); });\n    };\n  });\n})();\n";
const APP_CSS = ".meow-app{max-width:820px;margin:34px auto;text-align:left}\n.meow-app .form{margin:0 auto 20px}\n.meow-items{display:grid;gap:14px;margin:18px 0}\n.meow-item p{margin:4px 0}\n.meow-item-img{max-height:280px;width:100%;object-fit:cover}\n.meow-del{background:none;border:0;color:#e03131;cursor:pointer;font:600 13px inherit;padding:4px 0}\n.meow-chat-log{height:340px;overflow:auto;background:var(--meow-card,#fff);border:1px solid var(--meow-line,#ddd);\n  border-radius:18px;padding:18px;margin:16px 0;text-align:left}\n.meow-msg{padding:7px 0;border-bottom:1px dashed var(--meow-line,#eee);font-size:16px}\n.meow-chat-form{display:flex;gap:10px}\n.meow-chat-form input{flex:1;font:16px inherit;padding:13px 16px;border:1.5px solid var(--meow-line,#ddd);border-radius:999px;\n  background:var(--meow-bg,#fff);color:inherit}\n.meow-chat-form .btn{margin:0}\n.meow-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:999;background:#16121f;color:#fff;\n  padding:13px 24px;border-radius:999px;font:600 15px system-ui;box-shadow:0 16px 40px rgba(0,0,0,.3)}\n.meow-cart-row{display:flex;gap:14px;align-items:center;justify-content:space-between;padding:11px 0;\n  border-bottom:1px solid var(--meow-line,#eee)}\n.meow-cart-row button{background:none;border:0;cursor:pointer;color:#e03131;font-size:16px}\n.meow-cart-total{font-size:21px;font-weight:800;text-align:right;margin:14px 0}\n.auth-tabs{display:flex;gap:8px;justify-content:center;margin-bottom:8px}\n.meow-upload-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin:18px 0}\n.meow-upload-grid figure{margin:0}\n.meow-upload-grid img{height:190px;width:100%;object-fit:cover;margin:0}\n.meow-like{font-size:19px}\n.map-embed{width:100%;height:360px;border:0;border-radius:18px;margin:18px 0}\n";
const BACKEND_JS = "// MeowScript backend, made for you from your .meow file\n// deploy this folder on Vercel and /api/meow just works\n// data lives in memory on the serverless instance, so it can reset\n// on a cold start. For forever data run: meow serve page.meow\n// (that one uses a real SQLite database file) or plug in a database.\nconst crypto = require(\"crypto\");\nconst SPEC = __MEOW_SPEC__;\nconst db = global.__meowDb || (global.__meowDb = { users: [], sessions: {}, items: {} });\n\nfunction hash(password, salt) {\n  return crypto.scryptSync(String(password), salt, 32).toString(\"hex\");\n}\nfunction clean(value, depth) {\n  if (depth > 3) return \"\";\n  if (typeof value === \"string\") return value.slice(0, 1200000);\n  if (typeof value === \"number\" || typeof value === \"boolean\") return value;\n  if (Array.isArray(value)) return value.slice(0, 50).map(function (v) { return clean(v, depth + 1); });\n  if (value && typeof value === \"object\") {\n    const out = {};\n    Object.keys(value).slice(0, 30).forEach(function (k) { out[k.slice(0, 60)] = clean(value[k], depth + 1); });\n    return out;\n  }\n  return \"\";\n}\nfunction userFrom(req) {\n  const token = String(req.headers.authorization || \"\").replace(/^Bearer\\s+/i, \"\");\n  const id = db.sessions[token];\n  return db.users.find(function (u) { return u.id === id; }) || null;\n}\n\nmodule.exports = async function handler(req, res) {\n  res.setHeader(\"Access-Control-Allow-Origin\", \"*\");\n  res.setHeader(\"Access-Control-Allow-Headers\", \"Content-Type, Authorization, x-meow-admin\");\n  if (req.method === \"OPTIONS\") return res.status(204).end();\n  let body = req.body || {};\n  if (typeof body === \"string\") { try { body = JSON.parse(body); } catch (e) { body = {}; } }\n  if (req.method === \"GET\") body = Object.assign({}, req.query || {}, body);\n  const action = body.action || \"health\";\n  const send = function (code, obj) { res.status(code).json(obj); };\n\n  if (action === \"health\") return send(200, { ok: true, app: SPEC.title || \"MeowScript app\", collections: SPEC.collections });\n  if (action === \"custom\") {\n    const msg = (SPEC.custom || {})[body.name];\n    if (msg === undefined) return send(404, { error: \"No such api\" });\n    return send(200, { ok: true, message: msg });\n  }\n  if (action === \"signup\" || action === \"login\") {\n    const email = String(body.email || \"\").toLowerCase().trim();\n    const password = String(body.password || \"\");\n    if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email) || password.length < 4)\n      return send(400, { error: \"Use a real email and a password of 4+ characters\" });\n    let user = db.users.find(function (u) { return u.email === email; });\n    if (action === \"signup\") {\n      if (user) return send(400, { error: \"That email already has an account, log in\" });\n      const salt = crypto.randomBytes(12).toString(\"hex\");\n      user = { id: crypto.randomUUID(), name: String(body.name || email.split(\"@\")[0]).slice(0, 60),\n               email: email, salt: salt, pass: hash(password, salt) };\n      db.users.push(user);\n    } else if (!user || hash(password, user.salt) !== user.pass) {\n      return send(401, { error: \"Wrong email or password\" });\n    }\n    const token = crypto.randomBytes(24).toString(\"hex\");\n    db.sessions[token] = user.id;\n    return send(200, { user: { id: user.id, name: user.name, email: user.email }, token: token });\n  }\n  if (action === \"admin\") {\n    if (!process.env.MEOW_ADMIN || req.headers[\"x-meow-admin\"] !== process.env.MEOW_ADMIN)\n      return send(401, { error: \"Admin key needed. Set MEOW_ADMIN on your host.\" });\n    return send(200, { collections: db.items, users: db.users.length });\n  }\n\n  const collection = String(body.collection || \"submissions\");\n  const allowed = SPEC.collections.concat([\"submissions\", \"orders\", \"polls\", \"uploads\", \"comments\", \"likes\", \"hits\", \"bookings\"]);\n  const isChat = collection.indexOf(\"chat_\") === 0;\n  if (!allowed.includes(collection) && !isChat) return send(400, { error: \"Unknown collection: \" + collection });\n  db.items[collection] = db.items[collection] || [];\n  const rows = db.items[collection];\n  const me = userFrom(req);\n\n  if (action === \"list\") return send(200, { items: rows.slice(0, 200) });\n  if (action === \"create\") {\n    const item = Object.assign({ id: crypto.randomUUID(), at: Date.now(), by: me ? me.name : \"guest\" }, clean(body.data || {}, 0));\n    rows.unshift(item);\n    if (rows.length > 1000) rows.length = 1000;\n    return send(200, { item: item });\n  }\n  if (action === \"delete\") {\n    db.items[collection] = rows.filter(function (i) { return i.id !== body.id; });\n    return send(200, { ok: true });\n  }\n  if (action === \"update\") {\n    rows.forEach(function (i) { if (i.id === body.id) Object.assign(i, clean(body.data || {}, 0)); });\n    return send(200, { ok: true });\n  }\n  if (action === \"like\" || action === \"hit\") {\n    const name = action === \"like\" ? \"likes\" : \"hits\";\n    db.items[name] = db.items[name] || [];\n    const row = db.items[name][0] || { id: name, count: 0 };\n    row.count++;\n    db.items[name] = [row];\n    return send(200, { count: row.count });\n  }\n  return send(400, { error: \"Unknown action: \" + action });\n};\n";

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
  // full-stack spec: any app word turns the backend on by itself
  const spec = { title: "", collections: [], custom: {}, backend: false };
  const srcLines = String(source).split("\n").map(l => l.trim());
  const hasWord = w => srcLines.some(l => l.toLowerCase().startsWith(w + "**"));
  const wantsCart = hasWord("cart") || hasWord("checkout") || hasWord("shop");
  function useCollection(name) {
    spec.backend = true;
    if (name && !spec.collections.includes(name)) spec.collections.push(name);
  }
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

    if (word === "title") { title = text; spec.title = text; }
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
      const priceNum = (parts[1] || "").replace(/[^0-9.]/g, "");
      addGroup("product", `<div class="card product">${parts[2] ? `<img src="${safeUrl(parts[2])}" alt="${esc(parts[0])}" loading="lazy">` : `<div class="product-emoji">🛍️</div>`}<h3>${pretty(parts[0])}</h3><div class="price">${pretty(parts[1] || "")}</div>${wantsCart ? `<button class="btn small-btn" data-add-cart="${esc(parts[0])}" data-price="${priceNum}">Add to cart 🛒</button>` : parts[3] ? `<a class="btn small-btn" href="${safeUrl(parts[3])}">Buy now</a>` : ""}</div>`);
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
      useCollection("submissions");
      push(`<form class="form reveal" data-meow-form="${esc(parts[0] || "Contact us")}"><h3>${pretty(parts[0] || "Contact us")}</h3>${inputs}<button class="btn" type="submit">${pretty(parts[2] || "Send")}</button><p class="form-ok" hidden>Thanks! We got your message 🎉</p></form>`);
    }
    else if (word === "newsletter") { useCollection("submissions");
      push(`<form class="form newsletter reveal" data-meow-form="newsletter"><h3>${pretty(parts[0] || "Join our newsletter")}</h3>${parts[1] ? `<p>${pretty(parts[1])}</p>` : ""}<div class="row"><input type="email" placeholder="you@email.com" required><button class="btn" type="submit">${pretty(parts[2] || "Join")}</button></div><p class="form-ok" hidden>You are in 🎉</p></form>`); }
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
    else if (word === "backend" || word === "server") { spec.backend = true; }
    else if (word === "auth" || word === "login" || word === "signup") {
      spec.backend = true;
      push(`<div class="meow-app reveal" data-meow-auth><form class="form"><div class="auth-tabs"><button type="button" class="tab-btn on" data-auth-mode="signup">Sign up</button><button type="button" class="tab-btn" data-auth-mode="login">Log in</button></div><h3 data-auth-title>Create your account</h3><label>Your name<input name="name" type="text" placeholder="Sam"></label><label>Email<input name="email" type="email" required placeholder="you@email.com"></label><label>Password<input name="password" type="password" required minlength="4" placeholder="••••••••"></label><button class="btn" type="submit">Go 🚀</button></form><div class="meow-who form" hidden></div></div>`);
    }
    else if (word === "profile") { spec.backend = true; push(`<p class="reveal" data-meow-profile>👤 Not logged in yet</p>`); }
    else if (word === "database" || word === "db" || word === "api") {
      const name = (parts[0] || "items").toLowerCase().replace(/[^a-z0-9_]/g, "");
      if (parts[1] && !parts[1].includes(",")) spec.custom[name] = parts[1];
      useCollection(name);
      if (word === "api") push(`<p class="small">API ready: <code>POST /api/meow</code> with action list/create and collection <code>${esc(name)}</code>${spec.custom[name] ? `, or action custom name <code>${esc(name)}</code>` : ""}</p>`);
    }
    else if (word === "crud" || word === "posts" || word === "feed" || word === "todo" || word === "comments" || word === "notes") {
      const preset = { posts: ["posts", "title,text", "Write a post"], feed: ["posts", "title,text", "Share something"],
        todo: ["todos", "task", "Add a task"], comments: ["comments", "name,text", "Leave a comment"],
        notes: ["notes", "title,text", "New note"] }[word];
      const col = word === "crud" ? (parts[0] || "items").toLowerCase().replace(/[^a-z0-9_]/g, "") : preset[0];
      const fields = word === "crud" ? (parts[1] || "title,text").split(",").map(s => s.trim()).join(",") : preset[1];
      const label = word === "crud" ? "Add to " + col : preset[2];
      useCollection(col);
      const inputs = fields.split(",").map(f => /text|body|desc/i.test(f)
        ? `<label>${esc(f)}<textarea name="${esc(f)}" rows="3" required></textarea></label>`
        : `<label>${esc(f)}<input name="${esc(f)}" type="text" required></label>`).join("");
      push(`<div class="meow-app reveal" data-meow-list="${esc(col)}" data-fields="${esc(fields)}"><form class="form"><h3>${esc(label)}</h3>${inputs}<button class="btn" type="submit">Save</button></form><input class="search" type="search" placeholder="Search..." data-meow-filter><div class="meow-items"></div></div>`);
    }
    else if (word === "chat" || word === "realtime") {
      const room = (parts[0] || "general").toLowerCase().replace(/[^a-z0-9_]/g, "") || "general";
      spec.backend = true;
      push(`<div class="meow-app reveal" data-meow-chat="${esc(room)}"><h3>💬 ${esc(parts[1] || room)}</h3><div class="meow-chat-log"></div><form class="meow-chat-form"><input name="text" type="text" placeholder="Type a message..." autocomplete="off"><button class="btn" type="submit">Send</button></form></div>`);
    }
    else if (word === "cart" || word === "shop" || word === "checkout") {
      useCollection("orders");
      push(`<div class="meow-app reveal" data-meow-cart><h3>🛒 Your cart (<span data-cart-count>0</span>)</h3><div class="meow-cart-rows"></div><div class="meow-cart-total">Total: ₹0</div><form class="form" data-meow-checkout><h3>Checkout</h3><label>Your name<input name="name" required></label><label>Phone<input name="phone" type="tel" required></label><label>Address<textarea name="address" rows="2" required></textarea></label><button class="btn" type="submit">Place order</button><p class="small">Pay when it arrives, or connect a payment gateway later.</p></form></div>`);
    }
    else if (word === "pay") {
      useCollection("orders");
      push(`<button class="btn reveal" data-meow-pay="${esc(parts[1] || "order")}" data-price="${esc(parts[0] || "")}">Pay ${pretty(parts[0] || "")} ${parts[1] ? "· " + pretty(parts[1]) : ""}</button>`);
    }
    else if (word === "upload" || word === "photos") {
      useCollection("uploads");
      push(`<div class="meow-app reveal" data-meow-upload><form class="form"><h3>📸 ${esc(parts[0] && parts[0] !== "yes" ? parts[0] : "Upload a photo")}</h3><label>Pick a photo<input type="file" accept="image/*"></label><p class="small">Under 900KB, saved to your backend.</p></form><div class="meow-items meow-upload-grid"></div></div>`);
    }
    else if (word === "poll" || word === "vote") {
      useCollection("polls");
      const opts = (parts[1] || "Yes, No").split(",").map(s => s.trim()).filter(Boolean);
      push(`<div class="meow-app reveal" data-meow-poll="${esc(parts[0] || "poll")}" data-options="${esc(opts.join(","))}"><h3>🗳️ ${pretty(parts[0] || "Poll")}</h3><div>${opts.map(o => `<button class="btn ghost" data-vote="${esc(o)}">${pretty(o)}</button>`).join("")}</div><div class="meow-poll-results"></div></div>`);
    }
    else if (word === "booking" || word === "book") {
      useCollection("bookings");
      push(`<form class="form reveal" data-meow-form="booking" data-collection="bookings"><h3>📅 ${pretty(parts[0] && parts[0] !== "yes" ? parts[0] : "Book now")}</h3><label>Your name<input name="name" required></label><label>Phone<input name="phone" type="tel" required></label><label>Date<input name="date" type="date" required></label><label>Time<input name="time" type="time"></label><label>Note<textarea name="note" rows="2"></textarea></label><button class="btn" type="submit">Book it</button><p class="form-ok" hidden>Booked 🎉 See you soon.</p></form>`);
    }
    else if (word === "admin" || word === "dashboard") {
      spec.backend = true;
      push(`<div class="meow-app reveal" data-meow-admin><form class="form"><h3>🛠️ Admin</h3><label>Admin key<input name="key" type="password" placeholder="MEOW_ADMIN key, blank in demo"></label><button class="btn" type="submit">Show my data</button></form><div class="meow-admin-out"></div></div>`);
    }
    else if (word === "likes" || word === "like") {
      useCollection("likes");
      push(`<button class="btn ghost meow-like reveal" data-meow-like>❤️ <span>0</span></button>`);
    }
    else if (word === "live" || word === "visitors") {
      useCollection("hits");
      push(`<p class="reveal">👀 <strong data-meow-live>...</strong> visits so far</p>`);
    }
    else if (word === "bot" || word === "assistant") {
      push(`<div class="meow-app reveal" data-meow-bot="${esc(parts[0] && parts[0] !== "yes" ? parts[0] : "Hi! Ask me anything.")}" data-rules="${esc(parts[1] || "")}"><h3>🤖 Help bot</h3><div class="meow-chat-log"></div><form class="meow-chat-form"><input name="text" type="text" placeholder="Ask something..." autocomplete="off"><button class="btn" type="submit">Ask</button></form></div>`);
    }
    else if (word === "map") {
      push(`<iframe class="map-embed reveal" loading="lazy" title="map" src="https://maps.google.com/maps?q=${encodeURIComponent(text)}&output=embed"></iframe>`);
    }
    else if (word === "livesearch") {
      const col = (parts[0] || "posts").toLowerCase().replace(/[^a-z0-9_]/g, "");
      useCollection(col);
      push(`<div class="meow-app reveal" data-meow-list="${esc(col)}" data-fields="title,text" data-live><input class="search" type="search" placeholder="Search ${esc(col)}..." data-meow-filter><div class="meow-items"></div></div>`);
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
  :root{--meow-card:${theme.card};--meow-line:${theme.line};--meow-bg:${esc(pageBg)}}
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
  ${spec.backend ? APP_CSS : ""}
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
${spec.backend ? `<script>${APP_RUNTIME}<\/script>` : ""}
</body>
</html>`;
  spec.title = title;
  return { html, warnings, spec };
}


// one .meow file in, a whole full-stack app out:
// index.html for the page, api/meow.js for the backend
function buildApp(source) {
  const out = compile(source);
  const spec = out.spec;
  const files = { "index.html": out.html };
  if (spec.backend) {
    files["api/meow.js"] = BACKEND_JS.replace("__MEOW_SPEC__", JSON.stringify(spec));
    files["vercel.json"] = JSON.stringify({ cleanUrls: true }, null, 2);
    files["README-app.md"] = "# " + spec.title + "\n\nMade with MeowScript. Deploy this folder on Vercel and the backend at /api/meow just works.\nSet MEOW_ADMIN in your host settings to use the admin dashboard.\nServerless data can reset on cold starts; run meow serve page.meow for a real SQLite database.\n";
  }
  return { files, warnings: out.warnings, spec };
}

if (typeof module !== "undefined") module.exports = { compile, buildApp, templates, themes };
