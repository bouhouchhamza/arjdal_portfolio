import re

css = """
/* ========================================
   Investment Section Rebuild Exact Layout
   ======================================== */
.inv-rebuilt-wrapper {
  width: 100%;
  aspect-ratio: 1903 / 1410;
  background: #030303;
  position: relative;
  overflow: visible;
  color: #D8D8D8;
  font-family: 'Inter', sans-serif;
  box-sizing: border-box;
}

.investment-matter-wrapper {
  position: relative;
  overflow: visible;
}

.bridge-line {
  position: absolute;
  left: 37.668%;
  top: 0;
  width: 1px;
  height: calc(100% + 500px); /* Arbitrary enough to pass through Matter section */
  background: rgba(222,248,29,0.08);
  z-index: 1;
  pointer-events: none;
}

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
.inv-rebuilt-v1 { left: 12.133%; }
.inv-rebuilt-v2 { left: 37.668%; } /* The bridge line in wrapper takes care of this usually, but we can put it here too if needed, actually let's leave it out of local grid so it doesn't double-render */
.inv-rebuilt-v3 { left: 63.255%; }
.inv-rebuilt-v4 { left: 88.948%; }

.inv-rebuilt-line-h {
  position: absolute;
  left: 0;
  width: 100%;
  height: 1px;
  background: rgba(222,248,29,0.07);
}
.inv-rebuilt-h1 { top: 35.901%; }
.inv-rebuilt-h2 { top: 73.884%; } /* Added second horizontal line */

.inv-rebuilt-content {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
}

.inv-rebuilt-header {
  position: absolute;
  top: 18%;
  width: 100%;
}

.inv-rebuilt-header-left {
  position: absolute;
  left: 12.133%;
  padding-left: 20px;
}

.inv-rebuilt-intro-main {
  font-family: 'Syne', sans-serif;
  font-size: 10px;
  color: rgba(216,216,216,0.6);
  font-weight: 400;
  margin: 0;
}

.inv-rebuilt-header-right-col {
  position: absolute;
  left: 63.255%;
  padding-left: 20px;
  top: 50%;
}

.inv-rebuilt-intro-sub {
  font-size: 11px;
  line-height: 1.5;
  color: rgba(216,216,216,0.7);
  max-width: 250px;
  margin: 0;
}

.inv-rebuilt-title-area {
  position: absolute;
  top: 10%;
  right: 11.052%; /* aligned with 88.948% right edge */
  text-align: right;
  z-index: 5;
}

.inv-rebuilt-eyebrow {
  font-size: 8px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: rgba(216,216,216,0.6);
  margin-bottom: 15px;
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
  font-size: 6vw; /* responsive size */
  font-weight: 400;
  color: #D8D8D8;
  margin: 0;
  transform: translateX(15%);
}

.inv-rebuilt-columns {
  position: absolute;
  top: 38%; /* just below 35.901% line */
  width: 100%;
  display: flex;
}

.inv-rebuilt-col {
  display: flex;
  flex-direction: column;
}

.col-starter {
  position: absolute;
  left: 12.133%;
  width: 25.535%;
  padding: 30px;
  box-sizing: border-box;
}
.col-core {
  position: absolute;
  left: 37.668%;
  width: 25.587%;
  padding: 30px;
  box-sizing: border-box;
}
.col-signature {
  position: absolute;
  left: 63.255%;
  width: 25.693%;
  padding: 30px;
  box-sizing: border-box;
}

.inv-rebuilt-tier {
  font-family: 'Syne', sans-serif;
  font-size: 2vw;
  color: #D8D8D8;
  margin: 0 0 30px 0;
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
  font-size: 0.6vw;
  color: rgba(216,216,216,0.4);
  text-transform: uppercase;
}
.sig-label {
  margin-left: 10px;
}

.inv-rebuilt-price {
  color: #D8D8D8;
  font-size: 2.5vw;
  font-family: 'Inter', sans-serif;
  font-weight: 300;
}

.inv-rebuilt-desc {
  font-size: 0.7vw;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #D8D8D8;
  margin-bottom: 30px;
  line-height: 1.4;
  font-weight: 600;
}

.inv-rebuilt-includes {
  font-size: 0.8vw;
  color: rgba(216,216,216,0.6);
  margin-bottom: 20px;
}

.inv-rebuilt-includes p {
  margin: 0 0 10px 0;
  color: #D8D8D8;
  font-size: 0.7vw;
}

.inv-rebuilt-includes ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.inv-rebuilt-includes li {
  margin-bottom: 5px;
  line-height: 1.4;
  padding-left: 0;
}

.inv-rebuilt-outcome {
  font-size: 0.7vw;
  color: rgba(216,216,216,0.8);
  margin: 0;
  padding-top: 15px;
}

.right-align {
  text-align: right;
}

.inv-rebuilt-footer {
  position: absolute;
  top: 76%; /* Just below 73.884% line */
  width: 100%;
}

.footer-content-right {
  position: absolute;
  left: 37.668%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 40px;
  width: calc(63.255% - 37.668%); /* centers inside Core column exactly */
  padding: 20px 15px;
  box-sizing: border-box;
}

.inv-rebuilt-note {
  font-size: 0.7vw;
  color: rgba(216,216,216,0.5);
  line-height: 1.4;
  text-align: right;
  margin: 0;
}

.inv-rebuilt-note p {
  margin: 0;
}

.inv-rebuilt-button {
  background: #DEF81D;
  color: #030303;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  font-family: 'Inter', sans-serif;
  font-size: 0.8vw;
  font-weight: 600;
  cursor: pointer;
  text-transform: none;
}

.inv-rebuilt-button:hover {
  opacity: 0.9;
}
"""

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'r', encoding='utf-8') as f:
    old_css = f.read()

# Strip out old inv-rebuilt-wrapper and investment-matter-wrapper stuff
old_css = re.sub(r'/\* ========================================\s*Investment Section Rebuild.*?(?=\Z|/\* ========================================)', '', old_css, flags=re.DOTALL)
old_css = re.sub(r'/\* ========================================\s*Shared Sections Wrapper.*?(?=\Z|/\* ========================================)', '', old_css, flags=re.DOTALL)


with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'w', encoding='utf-8') as f:
    f.write(old_css + '\n' + css)
