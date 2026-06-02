import re

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Restore .inv-line-v2 but with height: calc(100% + 260px) instead of bottom: 0
content = re.sub(
    r'\.inv-line-v2 \{[^}]+\}',
    r'.inv-line-v2 {\n  left: 37.68%;\n  top: 0;\n  width: 1px;\n  height: calc(100% + 260px);\n  background: linear-gradient(to bottom, transparent 0%, rgba(222, 248, 29, 0.08) 35%, rgba(222, 248, 29, 0.08) 65%, transparent 100%);\n  animation: inv-drift-v 16s ease-in-out infinite;\n  z-index: 0;\n  pointer-events: none;\n}',
    content
)

# 2. Change .inv-section overflow to allow vertical protrusion
content = re.sub(
    r'\.inv-section \{([^}]+)overflow:\s*hidden;([^}]+)\}',
    r'.inv-section {\1overflow-x: hidden;\n  overflow-y: visible;\n  z-index: 1;\2}',
    content
)

# 3. Remove .sections-bridge-wrapper and its css
idx = content.find("/* ========================================\n   Shared Sections Bridge Wrapper")
if idx != -1:
    content = content[:idx]

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'w', encoding='utf-8') as f:
    f.write(content)
