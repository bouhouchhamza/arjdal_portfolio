import re

css = """
/* ========================================
   Investment Section Rebuild Exact Layout
   ======================================== */
.inv-rebuilt-wrapper {
  width: 100%;
  height: 880px; /* compact */
  background: #030303;
  position: relative;
  overflow: visible; /* We need overflow visible so the bridge line from App.tsx can pass through! */
  color: #D8D8D8;
  font-family: 'Inter', sans-serif;
  box-sizing: border-box;
}

/* We ensure the wrapper in App.tsx doesn't clip either */
.investment-matter-wrapper {
  position: relative;
  overflow: visible;
}

/* Background grid container */
.inv-rebuilt-grid {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.inv-rebuilt-line-v {
  position: absolute;
  top: 0;
  height: 100%;
  width: 1px;
  background: rgba(222,248,29,0.07);
}
.inv-rebuilt-v1 { left: 21%; }
.inv-rebuilt-v3 { left: 61%; }
.inv-rebuilt-v4 { left: 84%; }

/* The horizontal line starts left at 0 and goes across */
.inv-rebuilt-line-h {
  position: absolute;
  left: 0;
  width: 100%;
  height: 1px;
  background: rgba(222,248,29,0.07);
}
.inv-rebuilt-h1 { top: 280px; }

.inv-rebuilt-content {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.inv-rebuilt-header {
  position: absolute;
  top: 230px;
  width: 100%;
}

.inv-rebuilt-header-left {
  position: absolute;
  left: 21%;
  padding-left: 10px;
}

.inv-rebuilt-intro-main {
  font-family: 'Syne', sans-serif;
  font-size: 10px;
  color: rgba(216,216,216,0.6);
  font-weight: 400;
  letter-spacing: 0px;
  margin: 0;
}

.inv-rebuilt-header-right-col {
  position: absolute;
  left: 61%;
  padding-left: 10px;
  top: -20px;
}

.inv-rebuilt-intro-sub {
  font-size: 11px;
  line-height: 1.5;
  color: rgba(216,216,216,0.7);
  max-width: 250px;
  margin: 0;
}

/* Absolute top right title area */
.inv-rebuilt-title-area {
  position: absolute;
  top: 100px;
  right: 12%;
  text-align: right;
}

.inv-rebuilt-eyebrow {
  font-size: 8px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: rgba(216,216,216,0.6);
  margin-bottom: 10px;
  font-weight: 400;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 15px;
}
.eyebrow-line {
  display: inline-block;
  width: 30px;
  height: 1px;
  background: rgba(216,216,216,0.4);
}

.inv-rebuilt-title {
  font-family: 'Syne', sans-serif;
  font-size: 72px;
  font-weight: 400;
  color: #D8D8D8;
  margin: 0;
  transform: translateX(10%); /* Overlaps the rightmost line slightly */
}

/* Columns Section */
.inv-rebuilt-columns {
  position: absolute;
  top: 310px;
  width: 100%;
  display: flex;
}

.inv-rebuilt-col {
  display: flex;
  flex-direction: column;
}

.col-starter {
  position: absolute;
  left: 21%;
  width: 16%;
  padding-left: 15px;
}
.col-core {
  position: absolute;
  left: 37.68%;
  width: 23%;
  padding-left: 15px;
}
.col-signature {
  position: absolute;
  left: 61%;
  width: 23%;
  padding-right: 15px;
}

.inv-rebuilt-tier {
  font-family: 'Syne', sans-serif;
  font-size: 32px;
  color: #D8D8D8;
  margin: 0 0 40px 0;
  font-weight: 400;
}

.inv-rebuilt-price-block {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  gap: 10px;
}
.price-sig {
  justify-content: flex-end;
}

.price-label {
  font-size: 8px;
  color: rgba(216,216,216,0.4);
  text-transform: uppercase;
}
.sig-label {
  margin-left: 10px;
}

.inv-rebuilt-price {
  color: #D8D8D8;
  font-size: 42px;
  font-family: 'Inter', sans-serif;
  font-weight: 300;
}

.inv-rebuilt-desc {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #D8D8D8;
  margin-bottom: 30px;
  line-height: 1.4;
  font-weight: 600;
}

.inv-rebuilt-includes {
  font-size: 11px;
  color: rgba(216,216,216,0.6);
  margin-bottom: 30px;
}

.inv-rebuilt-includes p {
  margin: 0 0 10px 0;
  color: #D8D8D8;
  font-size: 10px;
}

.inv-rebuilt-includes ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.inv-rebuilt-includes li {
  margin-bottom: 5px;
  line-height: 1.4;
}

.inv-rebuilt-outcome {
  font-size: 10px;
  color: rgba(216,216,216,0.8);
  margin: 0;
}

/* Utilities for Signature column */
.right-align {
  text-align: right;
}

/* Footer Section */
.inv-rebuilt-footer {
  position: absolute;
  top: 700px;
  width: 100%;
}

.footer-content-right {
  position: absolute;
  left: 37.68%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: calc(61% - 37.68% + 23%); /* Spans from core to right edge of signature */
  padding: 0 15px;
}

.inv-rebuilt-note {
  font-size: 10px;
  color: rgba(216,216,216,0.5);
  line-height: 1.4;
  text-align: right;
  margin-right: 30px;
}

.inv-rebuilt-note p {
  margin: 0;
}

.inv-rebuilt-button {
  background: #DEF81D;
  color: #030303;
  border: none;
  padding: 12px 24px;
  border-radius: 4px;
  font-family: 'Syne', sans-serif;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  text-transform: uppercase;
}

.inv-rebuilt-button:hover {
  opacity: 0.9;
}
"""

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'r', encoding='utf-8') as f:
    old_css = f.read()

# Strip out old inv-rebuilt-wrapper stuff to avoid duplication
import re
old_css = re.sub(r'/\* ========================================\s*Investment Section Rebuild.*?(\n\n|$)', '', old_css, flags=re.DOTALL)

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'w', encoding='utf-8') as f:
    f.write(old_css + '\n' + css)
