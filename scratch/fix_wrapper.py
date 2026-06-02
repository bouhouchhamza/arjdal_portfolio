import re

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add investment-matter-wrapper CSS
new_css = """
/* ========================================
   Shared Sections Wrapper
   ======================================== */
.investment-matter-wrapper {
  position: relative;
  overflow: visible;
  background: #030303; /* Moved from sections so line can be seen */
  z-index: 1;
}

.bridge-line {
  position: absolute;
  left: 37.68%;
  top: 0;
  width: 1px;
  /* Investment height + 260px. Since Values is 900px, 100% - 900px + 260px = 100% - 640px */
  height: calc(100% - 640px);
  background: rgba(222, 248, 29, 0.08);
  z-index: 0; /* behind content */
  pointer-events: none;
}
"""

if "Shared Sections Wrapper" not in content:
    content = new_css + "\n" + content

# 2. Make backgrounds transparent so bridge-line is visible
content = re.sub(r'(\.inv-section \{[^}]+)background:\s*#030303;', r'\1background: transparent;', content)
content = re.sub(r'(\.matter-section \{[^}]+)background:\s*#030303;', r'\1background: transparent;', content)

# 3. Clean up the inv-line-v2 we put back previously
content = re.sub(r'\.inv-line-v2 \{[^}]+\}', '', content)

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'w', encoding='utf-8') as f:
    f.write(content)
