import re

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Remove .matter-section::before
content = re.sub(
    r'/\* Vertical Continuous Grid Line \*/\n\.matter-section::before \{[^}]+\}\n\n',
    '',
    content,
    flags=re.MULTILINE
)

# 2. Append the new wrapper and bridge line CSS
new_css = """
/* ========================================
   Shared Sections Bridge Wrapper
   ======================================== */
.sections-bridge-wrapper {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.sections-bridge-line {
  position: absolute;
  left: 37.68%; /* Matches the exact v2 grid line position */
  top: 0;
  width: 1px;
  /* Total height = Investment height + 260px into Values.
     Values is 900px high. So 100% - 900px + 260px = 100% - 640px */
  height: calc(100% - 640px);
  background: rgba(222, 248, 29, 0.08); /* Faint green matching Investment */
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.sections-bridge-line::after {
  content: "";
  position: absolute;
  top: -90px;
  left: 0;
  width: 1px;
  height: 90px;
  background: linear-gradient(
    to bottom,
    transparent,
    rgba(222, 248, 29, 0.25),
    transparent
  );
  animation: bridgeLineScan 8s linear infinite;
  animation-delay: -2s; /* To match the previous v2 scanner timing */
}

@keyframes bridgeLineScan {
  from {
    transform: translateY(0);
  }
  to {
    /* 1500px ensures it passes fully out of the bottom of the line (1247px max) */
    transform: translateY(1500px);
  }
}
"""

if "Shared Sections Bridge Wrapper" not in content:
    content += new_css

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'w', encoding='utf-8') as f:
    f.write(content)
