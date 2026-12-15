// MeowScript app runtime: talks to /api/meow when deployed,
// falls back to this browser's storage in the playground or a plain file
(function () {
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return this[k] || null; } },
                set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { this[k] = v; } } };
  var local = null, online = null;
  function localDb() {
    if (!local) { try { local = JSON.parse(store.get("meow_db") || "{}"); } catch (e) { local = {}; } }
    local.users = local.users || []; local.items = local.items || {};
    return local;
  }
  function saveLocal() { store.set("meow_db", JSON.stringify(local)); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function token() { return store.get("meow_token") || ""; }
  function me() { try { return JSON.parse(store.get("meow_user") || "null"); } catch (e) { return null; } }
  function toast(msg) {
    var t = document.createElement("div"); t.className = "meow-toast"; t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200);
  }

  // same actions the real backend understands, done locally as a demo
  function localApi(action, data) {
    var db = localDb(), col = data.collection || "submissions";
    db.items[col] = db.items[col] || [];
    if (action === "signup" || action === "login") {
      var email = (data.email || "").toLowerCase();
      var found = db.users.filter(function (u) { return u.email === email; })[0];
      if (action === "signup") {
        if (found) return Promise.reject(new Error("That email already has an account, log in"));
        found = { id: uid(), name: data.name || email.split("@")[0], email: email, pass: data.password };
        db.users.push(found); saveLocal();
      } else if (!found || found.pass !== data.password) return Promise.reject(new Error("Wrong email or password"));
      var user = { id: found.id, name: found.name, email: found.email };
      store.set("meow_token", "local-" + found.id); store.set("meow_user", JSON.stringify(user));
      return Promise.resolve({ user: user, token: "local-" + found.id, local: true });
    }
    if (action === "create") {
      var item = Object.assign({ id: uid(), at: Date.now(), by: me() ? me().name : "guest" }, data.data || {});
      db.items[col].unshift(item); saveLocal();
      return Promise.resolve({ item: item, local: true });
    }
    if (action === "list") return Promise.resolve({ items: db.items[col].slice(0, 200), local: true });
    if (action === "delete") {
      db.items[col] = db.items[col].filter(function (i) { return i.id !== data.id; }); saveLocal();
      return Promise.resolve({ ok: true, local: true });
    }
    if (action === "update") {
      db.items[col].forEach(function (i) { if (i.id === data.id) Object.assign(i, data.data || {}); }); saveLocal();
      return Promise.resolve({ ok: true, local: true });
    }
    if (action === "like") {
      var row = db.items.likes && db.items.likes[0];
      if (!db.items.likes) db.items.likes = [];
      row = db.items.likes[0] || { id: "likes", count: 0 };
      row.count++; db.items.likes = [row]; saveLocal();
      return Promise.resolve({ count: row.count, local: true });
    }
    if (action === "hit") {
      if (!db.items.hits) db.items.hits = [];
      var h = db.items.hits[0] || { id: "hits", count: 0 };
      h.count++; db.items.hits = [h]; saveLocal();
      return Promise.resolve({ count: h.count, local: true });
    }
    if (action === "admin") {
      var all = {}; Object.keys(db.items).forEach(function (k) { all[k] = db.items[k]; });
      return Promise.resolve({ collections: all, users: db.users.length, local: true });
    }
    return Promise.resolve({ ok: true, local: true });
  }

  function api(action, data) {
    data = data || {};
    if (online === false) return localApi(action, data);
    return fetch("/api/meow", {
      method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token() },
      body: JSON.stringify(Object.assign({ action: action }, data))
    }).then(function (r) {
      if (r.status === 404 || r.status === 405) { online = false; return localApi(action, data); }
      return r.json().then(function (j) {
        online = true;
        if (!r.ok) throw new Error(j.error || "Something went wrong");
        return j;
      });
    }).catch(function (e) {
      if (online === null && !/email|password|account|admin/i.test(e.message)) { online = false; return localApi(action, data); }
      throw e;
    });
  }
  window.Meow = { api: api, me: me, toast: toast };

  function fieldsOf(el) { return (el.dataset.fields || "title,text").split(",").map(function (s) { return s.trim(); }).filter(Boolean); }
  function itemHtml(item, fields, canDelete) {
    var main = fields.map(function (f) {
      if (!item[f]) return "";
      if (/^data:image/.test(item[f])) return '<img class="meow-item-img" src="' + esc(item[f]) + '" alt="">';
      return f === fields[0] ? "<strong>" + esc(item[f]) + "</strong>" : "<p>" + esc(item[f]) + "</p>";
    }).join("");
    var when = item.at ? new Date(item.at).toLocaleString() : "";
    return '<div class="card meow-item">' + main + '<p class="small">' + esc(item.by || "") + (when ? " · " + esc(when) : "") + "</p>" +
      (canDelete ? '<button class="meow-del" data-id="' + esc(item.id) + '">Delete</button>' : "") + "</div>";
  }

  // generic live list with an add form: posts, todo, comments, crud, feed
  document.querySelectorAll("[data-meow-list]").forEach(function (box) {
    var col = box.dataset.meowList, fields = fieldsOf(box), listEl = box.querySelector(".meow-items");
    var form = box.querySelector("form");
    function render() {
      api("list", { collection: col }).then(function (r) {
        listEl.innerHTML = r.items.length ? r.items.map(function (i) { return itemHtml(i, fields, true); }).join("")
          : '<p class="small">Nothing here yet. Be the first.</p>';
        listEl.querySelectorAll(".meow-del").forEach(function (b) {
          b.onclick = function () { api("delete", { collection: col, id: b.dataset.id }).then(render); };
        });
      }).catch(function (e) { listEl.innerHTML = '<p class="small">' + esc(e.message) + "</p>"; });
    }
    if (form) form.onsubmit = function (e) {
      e.preventDefault();
      var data = {};
      fields.forEach(function (f) { var inp = form.querySelector('[name="' + f + '"]'); if (inp) data[f] = inp.value.trim(); });
      if (box.dataset.done !== undefined) data.done = "no";
      api("create", { collection: col, data: data }).then(function () { form.reset(); toast("Saved"); render(); })
        .catch(function (err) { toast(err.message); });
    };
    var search = box.querySelector("[data-meow-filter]");
    if (search) search.oninput = function () {
      var q = search.value.toLowerCase();
      listEl.querySelectorAll(".meow-item").forEach(function (c) {
        c.style.display = c.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    };
    render();
    if (box.dataset.live !== undefined) setInterval(render, 4000);
  });

  // auth: one box, login and signup
  document.querySelectorAll("[data-meow-auth]").forEach(function (box) {
    var form = box.querySelector("form"), who = box.querySelector(".meow-who"), mode = "signup";
    function show() {
      var u = me();
      form.hidden = !!u; who.hidden = !u;
      if (u) who.innerHTML = "👋 Hi <strong>" + esc(u.name) + "</strong> (" + esc(u.email) + ') <button class="btn ghost small-btn" type="button">Log out</button>';
      var out = who.querySelector("button");
      if (out) out.onclick = function () { store.set("meow_token", ""); store.set("meow_user", "null"); show(); toast("Logged out"); };
      document.querySelectorAll("[data-meow-profile]").forEach(function (p) {
        p.innerHTML = u ? "👤 <strong>" + esc(u.name) + "</strong> · " + esc(u.email) : "👤 Not logged in yet";
      });
    }
    box.querySelectorAll("[data-auth-mode]").forEach(function (b) {
      b.onclick = function () {
        mode = b.dataset.authMode;
        box.querySelector("[data-auth-title]").textContent = mode === "signup" ? "Create your account" : "Welcome back";
        box.querySelector("[name=name]").closest("label").style.display = mode === "signup" ? "" : "none";
      };
    });
    form.onsubmit = function (e) {
      e.preventDefault();
      var d = { name: form.name.value.trim(), email: form.email.value.trim(), password: form.password.value };
      api(mode, d).then(function (r) {
        store.set("meow_token", r.token); store.set("meow_user", JSON.stringify(r.user));
        show(); toast(mode === "signup" ? "Account made 🎉" : "Welcome back 🎉");
      }).catch(function (err) { toast(err.message); });
    };
    show();
  });
  document.querySelectorAll("[data-meow-profile]").forEach(function (p) {
    var u = me(); p.innerHTML = u ? "👤 <strong>" + esc(u.name) + "</strong> · " + esc(u.email) : "👤 Not logged in yet";
  });

  // realtime chat room, polls every 2 seconds
  document.querySelectorAll("[data-meow-chat]").forEach(function (box) {
    var room = "chat_" + box.dataset.meowChat, log = box.querySelector(".meow-chat-log"), form = box.querySelector("form");
    var last = "";
    function render() {
      api("list", { collection: room }).then(function (r) {
        var html = r.items.slice().reverse().map(function (m) {
          return '<div class="meow-msg"><strong>' + esc(m.by || "guest") + "</strong> " + esc(m.text || "") + "</div>";
        }).join("");
        if (html !== last) { last = html; log.innerHTML = html || '<p class="small">No messages yet. Say hi.</p>'; log.scrollTop = log.scrollHeight; }
      }).catch(function () {});
    }
    form.onsubmit = function (e) {
      e.preventDefault();
      var text = form.text.value.trim(); if (!text) return;
      form.reset();
      api("create", { collection: room, data: { text: text } }).then(render).catch(function (err) { toast(err.message); });
    };
    render(); setInterval(render, 2000);
  });

  // cart plus checkout
  var cart = [];
  try { cart = JSON.parse(store.get("meow_cart") || "[]"); } catch (e) { cart = []; }
  function money(n) { return "₹" + n.toLocaleString("en-IN"); }
  function cartTotal() { return cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0); }
  function drawCart() {
    document.querySelectorAll("[data-meow-cart]").forEach(function (box) {
      var rows = box.querySelector(".meow-cart-rows"), total = box.querySelector(".meow-cart-total");
      rows.innerHTML = cart.length ? cart.map(function (i, ix) {
        return '<div class="meow-cart-row"><span>' + esc(i.name) + " × " + i.qty + "</span><strong>" + money(i.price * i.qty) +
          '</strong><button type="button" data-rm="' + ix + '">✕</button></div>';
      }).join("") : '<p class="small">Cart is empty.</p>';
      total.textContent = "Total: " + money(cartTotal());
      rows.querySelectorAll("[data-rm]").forEach(function (b) {
        b.onclick = function () { cart.splice(+b.dataset.rm, 1); store.set("meow_cart", JSON.stringify(cart)); drawCart(); };
      });
    });
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      el.textContent = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    });
  }
  document.querySelectorAll("[data-add-cart]").forEach(function (b) {
    b.onclick = function () {
      var name = b.dataset.addCart, price = parseFloat(b.dataset.price) || 0;
      var found = cart.filter(function (i) { return i.name === name; })[0];
      if (found) found.qty++; else cart.push({ name: name, price: price, qty: 1 });
      store.set("meow_cart", JSON.stringify(cart)); drawCart(); toast(name + " added to cart 🛒");
    };
  });
  document.querySelectorAll("[data-meow-checkout]").forEach(function (form) {
    form.onsubmit = function (e) {
      e.preventDefault();
      if (!cart.length) { toast("Cart is empty"); return; }
      var data = { name: form.name.value.trim(), phone: form.phone.value.trim(), address: form.address.value.trim(),
                   items: cart.map(function (i) { return i.name + " x" + i.qty; }).join(", "), total: money(cartTotal()) };
      api("create", { collection: "orders", data: data }).then(function () {
        cart = []; store.set("meow_cart", "[]"); drawCart(); form.reset();
        toast("Order placed 🎉 We will call you to confirm.");
      }).catch(function (err) { toast(err.message); });
    };
  });
  drawCart();

  // pay button: makes an order (connect a real gateway later for money)
  document.querySelectorAll("[data-meow-pay]").forEach(function (b) {
    b.onclick = function () {
      api("create", { collection: "orders", data: { items: b.dataset.meowPay, total: b.dataset.price || "" } })
        .then(function () { toast("Order saved 🎉"); }).catch(function (e) { toast(e.message); });
    };
  });

  // poll with live results
  document.querySelectorAll("[data-meow-poll]").forEach(function (box) {
    var opts = box.dataset.options.split(",").map(function (s) { return s.trim(); });
    function render() {
      api("list", { collection: "polls" }).then(function (r) {
        var votes = r.items.filter(function (i) { return i.poll === box.dataset.meowPoll; });
        box.querySelector(".meow-poll-results").innerHTML = opts.map(function (o) {
          var n = votes.filter(function (v) { return v.choice === o; }).length;
          var pct = votes.length ? Math.round(n * 100 / votes.length) : 0;
          return '<div class="progress"><div class="progress-top"><span>' + esc(o) + "</span><span>" + n + " (" + pct + '%)</span></div><div class="bar"><i style="width:' + pct + '%"></i></div></div>';
        }).join("") + '<p class="small">' + votes.length + " votes</p>";
      }).catch(function () {});
    }
    box.querySelectorAll("[data-vote]").forEach(function (b) {
      b.onclick = function () {
        api("create", { collection: "polls", data: { poll: box.dataset.meowPoll, choice: b.dataset.vote } })
          .then(function () { toast("Vote counted"); render(); });
      };
    });
    render();
  });

  // upload photos, preview plus save
  document.querySelectorAll("[data-meow-upload]").forEach(function (box) {
    var input = box.querySelector("input[type=file]"), grid = box.querySelector(".meow-items");
    function render() {
      api("list", { collection: "uploads" }).then(function (r) {
        grid.innerHTML = r.items.map(function (i) {
          return '<figure><img src="' + esc(i.image) + '" alt=""><figcaption>' + esc(i.by || "") + "</figcaption></figure>";
        }).join("") || '<p class="small">No photos yet.</p>';
      }).catch(function () {});
    }
    input.onchange = function () {
      var file = input.files[0]; if (!file) return;
      if (file.size > 900000) { toast("Photo too big, keep it under 900KB"); return; }
      var reader = new FileReader();
      reader.onload = function () {
        api("create", { collection: "uploads", data: { image: reader.result } })
          .then(function () { toast("Photo uploaded 🎉"); render(); }).catch(function (e) { toast(e.message); });
      };
      reader.readAsDataURL(file);
    };
    render();
  });

  // like button and visitor counter
  document.querySelectorAll("[data-meow-like]").forEach(function (b) {
    api("list", { collection: "likes" }).then(function (r) {
      b.querySelector("span").textContent = r.items[0] ? r.items[0].count : 0;
    }).catch(function () {});
    b.onclick = function () {
      api("like", {}).then(function (r) { b.querySelector("span").textContent = r.count; });
    };
  });
  document.querySelectorAll("[data-meow-live]").forEach(function (el) {
    api("hit", {}).then(function (r) { el.textContent = r.count; }).catch(function () { el.textContent = "1"; });
  });

  // simple FAQ bot
  document.querySelectorAll("[data-meow-bot]").forEach(function (box) {
    var log = box.querySelector(".meow-chat-log"), form = box.querySelector("form");
    var rules = {};
    (box.dataset.rules || "").split(";").forEach(function (r) {
      var bits = r.split(":"); if (bits.length > 1) rules[bits[0].trim().toLowerCase()] = bits.slice(1).join(":").trim();
    });
    function say(who, text) {
      log.innerHTML += '<div class="meow-msg"><strong>' + esc(who) + "</strong> " + esc(text) + "</div>";
      log.scrollTop = log.scrollHeight;
    }
    say("Bot", box.dataset.meowBot || "Hi! Ask me anything.");
    form.onsubmit = function (e) {
      e.preventDefault();
      var q = form.text.value.trim(); if (!q) return;
      say("You", q); form.reset();
      var hit = Object.keys(rules).filter(function (k) { return q.toLowerCase().includes(k); })[0];
      setTimeout(function () { say("Bot", hit ? rules[hit] : "Good question. A human will reply soon, or try asking about " + (Object.keys(rules).join(", ") || "us") + "."); }, 350);
    };
  });

  // admin dashboard
  document.querySelectorAll("[data-meow-admin]").forEach(function (box) {
    var out = box.querySelector(".meow-admin-out"), form = box.querySelector("form");
    form.onsubmit = function (e) {
      e.preventDefault();
      fetch("/api/meow", { method: "POST", headers: { "Content-Type": "application/json", "x-meow-admin": form.key.value },
        body: JSON.stringify({ action: "admin" }) })
        .then(function (r) { if (!r.ok) throw new Error("no"); return r.json(); })
        .catch(function () { return localApi("admin", {}); })
        .then(function (r) {
          var html = '<p class="small">' + (r.local ? "Demo data from this browser" : "Live backend data") + " · " + r.users + " users</p>";
          Object.keys(r.collections).forEach(function (k) {
            html += "<h3>" + esc(k) + " (" + r.collections[k].length + ")</h3>" +
              r.collections[k].slice(0, 30).map(function (i) {
                return '<div class="card meow-item"><p>' + esc(Object.keys(i).filter(function (f) { return f !== "image"; })
                  .map(function (f) { return f + ": " + i[f]; }).join(" · ")) + "</p></div>";
              }).join("");
          });
          out.innerHTML = html || '<p class="small">Nothing yet.</p>';
        });
    };
  });

  // normal forms and newsletter save to the backend too
  document.querySelectorAll("[data-meow-form]").forEach(function (f) {
    f.onsubmit = function (e) {
      e.preventDefault();
      var data = { form: f.dataset.meowForm || "form" };
      f.querySelectorAll("input,textarea,select").forEach(function (inp) {
        if (inp.name || inp.placeholder) data[inp.name || inp.placeholder] = inp.value;
      });
      api("create", { collection: f.dataset.collection || "submissions", data: data })
        .then(function () {
          var ok = f.querySelector(".form-ok"); if (ok) ok.hidden = false;
          f.reset(); toast("Sent 🎉");
        }).catch(function (err) { toast(err.message); });
    };
  });
})();
