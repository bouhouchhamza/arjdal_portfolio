with open("c:/laragon/www/ahmed_portfolio/src/index.css", "r", encoding="utf-8") as f:
    lines = f.readlines()

keywords = ["work", "selected", "project", "aside", "list"]
for i, line in enumerate(lines):
    for keyword in keywords:
        if keyword in line.lower():
            print(f"Line {i+1}: {line.strip()}")
