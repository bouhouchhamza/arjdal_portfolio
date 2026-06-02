import re

css = """
/* ========================================
   Investment Section Rebuild
   ======================================== */
.inv-rebuilt-wrapper {
  width: 100%;
  height: 980px;
  background: #030303;
  position: relative;
  overflow: hidden;
  color: #D8D8D8;
  font-family: 'Inter', sans-serif;
  padding: 80px 4vw 40px 4vw;
  box-sizing: border-box;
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
.inv-rebuilt-v1 { left: 33.33%; }
.inv-rebuilt-v2 { left: 66.66%; }

.inv-rebuilt-line-h {
  position: absolute;
  left: 0;
  width: 100%;
  height: 1px;
  background: rgba(222,248,29,0.07);
}
.inv-rebuilt-h1 { top: 320px; }
.inv-rebuilt-h2 { bottom: 120px; }

.inv-rebuilt-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  height: 100%;
  justify-content: space-between;
}

.inv-rebuilt-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 60px;
}

.inv-rebuilt-header-left {
  max-width: 65%;
}

.inv-rebuilt-eyebrow {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: rgba(216,216,216,0.6);
  margin-bottom: 40px;
  font-weight: 400;
}

.inv-rebuilt-intro-split {
  display: flex;
  gap: 4vw;
  max-width: 800px;
}

.inv-rebuilt-intro-main {
  font-family: 'Syne', sans-serif;
  font-size: 32px;
  line-height: 1.2;
  font-weight: 500;
  color: #fff;
  flex: 1.2;
}

.inv-rebuilt-intro-sub {
  font-size: 14px;
  line-height: 1.6;
  color: rgba(216,216,216,0.7);
  flex: 1;
  padding-top: 8px;
}

.inv-rebuilt-header-right {
  text-align: right;
}

.inv-rebuilt-title {
  font-family: 'Syne', sans-serif;
  font-size: 48px;
  font-weight: 400;
  color: #fff;
  margin: 0;
}

.inv-rebuilt-columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4vw;
  margin-top: 60px;
  margin-bottom: auto;
}

.inv-rebuilt-col {
  display: flex;
  flex-direction: column;
}

.inv-rebuilt-tier {
  font-family: 'Syne', sans-serif;
  font-size: 24px;
  color: #fff;
  margin-bottom: 12px;
  font-weight: 500;
}

.inv-rebuilt-price {
  color: rgba(216,216,216,0.5);
  font-size: 18px;
  font-weight: 400;
}

.inv-rebuilt-desc {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #DEF81D;
  margin-bottom: 24px;
  line-height: 1.4;
}

.inv-rebuilt-includes {
  font-size: 14px;
  color: rgba(216,216,216,0.8);
  margin-bottom: 40px;
  flex-grow: 1;
}

.inv-rebuilt-includes p {
  margin-bottom: 12px;
  color: #fff;
  font-weight: 500;
}

.inv-rebuilt-includes ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.inv-rebuilt-includes li {
  margin-bottom: 8px;
  position: relative;
  padding-left: 12px;
  line-height: 1.5;
}

.inv-rebuilt-includes li::before {
  content: '-';
  position: absolute;
  left: 0;
  color: rgba(216,216,216,0.5);
}

.inv-rebuilt-outcome {
  font-size: 13px;
  color: #fff;
  padding-top: 16px;
}

.inv-rebuilt-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-top: 30px;
  margin-top: 40px;
}

.inv-rebuilt-note {
  font-size: 12px;
  color: rgba(216,216,216,0.5);
  line-height: 1.6;
}

.inv-rebuilt-note p {
  margin: 0;
}

.inv-rebuilt-button {
  background: transparent;
  color: #fff;
  border: 1px solid rgba(255,255,255,0.2);
  padding: 12px 32px;
  border-radius: 40px;
  font-family: 'Syne', sans-serif;
  font-size: 14px;
  cursor: pointer;
  text-transform: uppercase;
  transition: border-color 0.3s ease;
}

.inv-rebuilt-button:hover {
  border-color: #DEF81D;
}
"""

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'a', encoding='utf-8') as f:
    f.write(css)
