# upload the wheel to pypi with the connected custom.pypi credential
import hashlib, pathlib, sys, urllib.request, uuid
sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import dynamic_credential_entry

wheel = sorted(pathlib.Path.home().glob("workspace/meowscript/python/dist/*.whl"))[-1]
data = wheel.read_bytes()
entry = dynamic_credential_entry("custom.pypi")
token = entry["surrogate"]

fields = {
    ":action": "file_upload", "protocol_version": "1",
    "metadata_version": "2.1", "name": "meowscript", "version": "0.6.0",
    "summary": "Full-stack apps in easy words - auth, database, chat, shop, backend, one line each",
    "home_page": "https://meowscript-two.vercel.app",
    "license": "MIT", "requires_python": ">=3.8",
    "filetype": "bdist_wheel", "pyversion": "py3",
    "md5_digest": hashlib.md5(data).hexdigest(),
    "sha256_digest": hashlib.sha256(data).hexdigest(),
}
boundary = uuid.uuid4().hex
body = b""
for k, v in fields.items():
    body += (f"--{boundary}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n").encode()
body += (f"--{boundary}\r\nContent-Disposition: form-data; name=\"content\"; "
         f"filename=\"{wheel.name}\"\r\nContent-Type: application/octet-stream\r\n\r\n").encode()
body += data + f"\r\n--{boundary}--\r\n".encode()
req = urllib.request.Request("https://upload.pypi.org/legacy/", data=body, headers={
    "Authorization": "Bearer " + str(token),
    "Content-Type": f"multipart/form-data; boundary={boundary}",
})
try:
    with urllib.request.urlopen(req) as r:
        print("uploaded", wheel.name, r.status)
except urllib.error.HTTPError as e:
    print("failed", e.code, e.read().decode()[:500])
