import re

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'r', encoding='utf-8') as f:
    content = f.read()

# Remove all animations from .inv-line-v1, v3, v4, h1, h2
content = re.sub(r'^\s*animation:\s*inv-drift.*$\n', '', content, flags=re.MULTILINE)
content = re.sub(r'^\s*animation:\s*inv-scan.*$\n', '', content, flags=re.MULTILINE)

# Also completely remove the @keyframes for inv-drift-v and inv-drift-h just in case
content = re.sub(r'@keyframes inv-drift-v \{[^}]+\}\n?', '', content)
content = re.sub(r'@keyframes inv-drift-h \{[^}]+\}\n?', '', content)
content = re.sub(r'@keyframes inv-scan-v \{[^}]+\}\n?', '', content)
content = re.sub(r'@keyframes inv-scan-h \{[^}]+\}\n?', '', content)

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'w', encoding='utf-8') as f:
    f.write(content)
