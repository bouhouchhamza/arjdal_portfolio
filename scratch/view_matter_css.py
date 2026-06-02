with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find("/* ========================================\n   \"What's really matter\" Section Styles (Grid Rebuild)")
if start_idx != -1:
    print(content[start_idx:])
