// MeowScript backend, made for you from your .meow file
// deploy this folder on Vercel and /api/meow just works
// data lives in memory on the serverless instance, so it can reset
// on a cold start. For forever data run: meow serve page.meow
// (that one uses a real SQLite database file) or plug in a database.
const crypto = require("crypto");
const SPEC = {"title":"MeowApp - everything in one file","collections":["posts","orders","polls","uploads","todos","bookings","hello","likes","hits"],"custom":{"hello":"Hello from your MeowScript backend"},"backend":true};
const db = global.__meowDb || (global.__meowDb = { users: [], sessions: {}, items: {} });

function hash(password, salt) {
  return crypto.scryptSync(String(password), salt, 32).toString("hex");
}
function clean(value, depth) {
  if (depth > 3) return "";
  if (typeof value === "string") return value.slice(0, 1200000);
  if (typeof value === "number" || typeof value === "boolean") return value;
  if (Array.isArray(value)) return value.slice(0, 50).map(function (v) { return clean(v, depth + 1); });
  if (value && typeof value === "object") {
    const out = {};
    Object.keys(value).slice(0, 30).forEach(function (k) { out[k.slice(0, 60)] = clean(value[k], depth + 1); });
    return out;
  }
  return "";
}
function userFrom(req) {
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  const id = db.sessions[token];
  return db.users.find(function (u) { return u.id === id; }) || null;
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, x-meow-admin");
  if (req.method === "OPTIONS") return res.status(204).end();
  let body = req.body || {};
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  if (req.method === "GET") body = Object.assign({}, req.query || {}, body);
  const action = body.action || "health";
  const send = function (code, obj) { res.status(code).json(obj); };

  if (action === "health") return send(200, { ok: true, app: SPEC.title || "MeowScript app", collections: SPEC.collections });
  if (action === "custom") {
    const msg = (SPEC.custom || {})[body.name];
    if (msg === undefined) return send(404, { error: "No such api" });
    return send(200, { ok: true, message: msg });
  }
  if (action === "signup" || action === "login") {
    const email = String(body.email || "").toLowerCase().trim();
    const password = String(body.password || "");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || password.length < 4)
      return send(400, { error: "Use a real email and a password of 4+ characters" });
    let user = db.users.find(function (u) { return u.email === email; });
    if (action === "signup") {
      if (user) return send(400, { error: "That email already has an account, log in" });
      const salt = crypto.randomBytes(12).toString("hex");
      user = { id: crypto.randomUUID(), name: String(body.name || email.split("@")[0]).slice(0, 60),
               email: email, salt: salt, pass: hash(password, salt) };
      db.users.push(user);
    } else if (!user || hash(password, user.salt) !== user.pass) {
      return send(401, { error: "Wrong email or password" });
    }
    const token = crypto.randomBytes(24).toString("hex");
    db.sessions[token] = user.id;
    return send(200, { user: { id: user.id, name: user.name, email: user.email }, token: token });
  }
  if (action === "admin") {
    if (!process.env.MEOW_ADMIN || req.headers["x-meow-admin"] !== process.env.MEOW_ADMIN)
      return send(401, { error: "Admin key needed. Set MEOW_ADMIN on your host." });
    return send(200, { collections: db.items, users: db.users.length });
  }

  const collection = String(body.collection || "submissions");
  const allowed = SPEC.collections.concat(["submissions", "orders", "polls", "uploads", "comments", "likes", "hits", "bookings"]);
  const isChat = collection.indexOf("chat_") === 0;
  if (!allowed.includes(collection) && !isChat) return send(400, { error: "Unknown collection: " + collection });
  db.items[collection] = db.items[collection] || [];
  const rows = db.items[collection];
  const me = userFrom(req);

  if (action === "list") return send(200, { items: rows.slice(0, 200) });
  if (action === "create") {
    const item = Object.assign({ id: crypto.randomUUID(), at: Date.now(), by: me ? me.name : "guest" }, clean(body.data || {}, 0));
    rows.unshift(item);
    if (rows.length > 1000) rows.length = 1000;
    return send(200, { item: item });
  }
  if (action === "delete") {
    db.items[collection] = rows.filter(function (i) { return i.id !== body.id; });
    return send(200, { ok: true });
  }
  if (action === "update") {
    rows.forEach(function (i) { if (i.id === body.id) Object.assign(i, clean(body.data || {}, 0)); });
    return send(200, { ok: true });
  }
  if (action === "like" || action === "hit") {
    const name = action === "like" ? "likes" : "hits";
    db.items[name] = db.items[name] || [];
    const row = db.items[name][0] || { id: name, count: 0 };
    row.count++;
    db.items[name] = [row];
    return send(200, { count: row.count });
  }
  return send(400, { error: "Unknown action: " + action });
};
