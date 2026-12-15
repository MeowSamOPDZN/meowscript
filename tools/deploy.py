# deploy a folder to vercel through the connector, files inline
import json, pathlib, subprocess, sys

TEAM = "team_62exBr4n9Wj6gXE6J4HsZmYF"

def deploy(folder, name):
    folder = pathlib.Path(folder)
    files = []
    for path in sorted(folder.rglob("*")):
        if path.is_file() and ".vercel" not in path.parts:
            files.append({"file": str(path.relative_to(folder)),
                          "data": path.read_text(encoding="utf-8"), "encoding": "utf-8"})
    args = {"teamId": TEAM, "requestBody": {"name": name, "project": name,
            "target": "production", "files": files}}
    out = subprocess.run(["/opt/hatch/bin/vercel", "call-tool", "--name", "create_deployment",
                          "--arguments-json", json.dumps(args)],
                         capture_output=True, text=True)
    print(name, [f["file"] for f in files])
    print(out.stdout[:1200] or out.stderr[:1200])

if __name__ == "__main__":
    deploy(sys.argv[1], sys.argv[2])
