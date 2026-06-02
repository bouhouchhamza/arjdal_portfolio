wrapper_css = """
/* ========================================
   Shared Sections Wrapper
   ======================================== */
.investment-matter-wrapper {
  position: relative;
  overflow: visible;
}

.bridge-line {
  position: absolute;
  left: 37.68%;
  top: 0;
  width: 1px;
  /* Make sure it drops far enough down to pass the boundary into Values/Matter */
  height: calc(880px + 260px); 
  background: rgba(222,248,29,0.08);
  z-index: 1;
  pointer-events: none;
}
"""

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'a', encoding='utf-8') as f:
    f.write(wrapper_css)
