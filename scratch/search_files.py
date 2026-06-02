import os

src_dir = "c:/laragon/www/ahmed_portfolio"
matches = []

for root, dirs, files in os.walk(src_dir):
    # Skip node_modules and .git
    if "node_modules" in root or ".git" in root or ".sixth" in root or "dist" in root:
        continue
    for file in files:
        if file.endswith((".tsx", ".ts", ".css", ".html", ".js")):
            path = os.path.join(root, file)
            try:
                with open(path, "r", encoding="utf-8") as f:
                    content = f.read()
                    if "investment-canvas" in content or "inv-bottom-note" in content or "inv-talk-button" in content:
                        matches.append(path)
            except Exception as e:
                pass

print("Matching files:", matches)
