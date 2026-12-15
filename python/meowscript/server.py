# meow serve page.meow runs the page plus a real backend
# data goes in a SQLite file next to your .meow, so it stays forever
import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import time
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


class Store:
    def __init__(self, db_path, spec):
        self.spec = spec
        self.db = sqlite3.connect(db_path, check_same_thread=False)
        self.db.executescript(
            "create table if not exists users(id text primary key, name text, email text unique, salt text, pass text);"
            "create table if not exists sessions(token text primary key, user_id text);"
            "create table if not exists items(collection text, id text, data text, at integer);"
        )
        self.db.commit()

    def _hash(self, password, salt):
        return hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), 60000).hex()

    def _rows(self, collection):
        cur = self.db.execute(
            "select data from items where collection=? order by at desc limit 200", (collection,))
        return [json.loads(r[0]) for r in cur.fetchall()]

    def _save(self, collection, item):
        self.db.execute("insert into items values(?,?,?,?)",
                        (collection, item["id"], json.dumps(item), int(time.time() * 1000)))
        self.db.commit()

    def handle(self, body, headers):
        action = body.get("action") or "health"
        if action == "health":
            return 200, {"ok": True, "app": self.spec.get("title"), "collections": self.spec["collections"]}
        if action == "custom":
            msg = self.spec.get("custom", {}).get(body.get("name"))
            return (200, {"ok": True, "message": msg}) if msg is not None else (404, {"error": "No such api"})
        if action in ("signup", "login"):
            email = str(body.get("email") or "").lower().strip()
            password = str(body.get("password") or "")
            if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email) or len(password) < 4:
                return 400, {"error": "Use a real email and a password of 4+ characters"}
            row = self.db.execute("select id,name,salt,pass from users where email=?", (email,)).fetchone()
            if action == "signup":
                if row:
                    return 400, {"error": "That email already has an account, log in"}
                salt = secrets.token_hex(12)
                user = {"id": uuid.uuid4().hex, "name": str(body.get("name") or email.split("@")[0])[:60], "email": email}
                self.db.execute("insert into users values(?,?,?,?,?)",
                                (user["id"], user["name"], email, salt, self._hash(password, salt)))
                self.db.commit()
            else:
                if not row or not hmac.compare_digest(self._hash(password, row[2]), row[3]):
                    return 401, {"error": "Wrong email or password"}
                user = {"id": row[0], "name": row[1], "email": email}
            token = secrets.token_hex(24)
            self.db.execute("insert into sessions values(?,?)", (token, user["id"]))
            self.db.commit()
            return 200, {"user": user, "token": token}
        if action == "admin":
            key = os.environ.get("MEOW_ADMIN", "")
            if not key or headers.get("x-meow-admin") != key:
                return 401, {"error": "Admin key needed. Set MEOW_ADMIN."}
            cols = {}
            for (name,) in self.db.execute("select distinct collection from items"):
                cols[name] = self._rows(name)
            users = self.db.execute("select count(*) from users").fetchone()[0]
            return 200, {"collections": cols, "users": users}

        collection = str(body.get("collection") or "submissions")
        allowed = self.spec["collections"] + ["submissions", "orders", "polls", "uploads",
                                              "comments", "likes", "hits", "bookings"]
        if collection not in allowed and not collection.startswith("chat_"):
            return 400, {"error": "Unknown collection: " + collection}
        token = str(headers.get("authorization") or "").replace("Bearer ", "")
        me = self.db.execute(
            "select users.name from sessions join users on users.id=sessions.user_id where token=?",
            (token,)).fetchone()

        if action == "list":
            return 200, {"items": self._rows(collection)}
        if action == "create":
            data = body.get("data") or {}
            item = {"id": uuid.uuid4().hex, "at": int(time.time() * 1000),
                    "by": me[0] if me else "guest"}
            for k, v in list(data.items())[:30]:
                item[str(k)[:60]] = v[:1200000] if isinstance(v, str) else v
            self._save(collection, item)
            return 200, {"item": item}
        if action == "delete":
            self.db.execute("delete from items where collection=? and id=?", (collection, body.get("id")))
            self.db.commit()
            return 200, {"ok": True}
        if action == "update":
            rows = self._rows(collection)
            for item in rows:
                if item["id"] == body.get("id"):
                    item.update(body.get("data") or {})
                    self.db.execute("update items set data=? where collection=? and id=?",
                                    (json.dumps(item), collection, item["id"]))
            self.db.commit()
            return 200, {"ok": True}
        if action in ("like", "hit"):
            name = "likes" if action == "like" else "hits"
            rows = self._rows(name)
            count = (rows[0]["count"] if rows else 0) + 1
            self.db.execute("delete from items where collection=?", (name,))
            self._save(name, {"id": name, "count": count})
            return 200, {"count": count}
        return 400, {"error": "Unknown action: " + action}


def serve(html, spec, db_path="meow.db", port=8000):
    store = Store(db_path, spec)

    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def _send(self, code, payload, kind="application/json"):
            data = payload if isinstance(payload, bytes) else payload.encode()
            self.send_response(code)
            self.send_header("Content-Type", kind)
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def do_GET(self):
            if self.path.startswith("/api/meow"):
                code, out = store.handle({"action": "health"}, {})
                self._send(code, json.dumps(out))
            else:
                self._send(200, html, "text/html; charset=utf-8")

        def do_POST(self):
            if not self.path.startswith("/api/meow"):
                return self._send(404, json.dumps({"error": "not found"}))
            length = min(int(self.headers.get("Content-Length") or 0), 2000000)
            try:
                body = json.loads(self.rfile.read(length) or b"{}")
            except ValueError:
                body = {}
            headers = {k.lower(): v for k, v in self.headers.items()}
            code, out = store.handle(body, headers)
            self._send(code, json.dumps(out))

    print(f"MeowScript app running at http://localhost:{port}  (database: {db_path})")
    ThreadingHTTPServer(("", port), Handler).serve_forever()
