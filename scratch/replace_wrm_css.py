import re

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find("/* ========================================\n   \"What's really matter\" Section Styles")
if start_idx != -1:
    content = content[:start_idx]

new_css = """/* ========================================
   "What's really matter" Section Styles
   Canvas: 1903px × 1413px
   ======================================== */
.wrm-section {
  position: relative;
  height: 1413px;
  background: #030303;
  border: 2px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.wrm-canvas {
  position: relative;
  width: 1903px;
  height: 1413px;
  margin: 0 auto;
}

/* Vertical Lines */
.wrm-line-v {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(222, 248, 29, 0.055);
  pointer-events: none;
  z-index: 0;
}
.wrm-line-v1 { left: 231px; }
.wrm-line-v2 { left: 717px; }
.wrm-line-v2::after {
  content: '';
  position: absolute;
  left: 0;
  width: 1px;
  height: 90px;
  background: linear-gradient(to bottom, transparent, #DEF81D, transparent);
  opacity: 0.25;
  animation: wrm-scanner 8s linear infinite;
}
@keyframes wrm-scanner {
  0% { top: -90px; }
  100% { top: 100%; }
}
.wrm-line-v3 { left: 1204px; }
.wrm-line-v4 { left: 1693px; }

/* Header Elements */
.wrm-hdr-label {
  position: absolute;
  left: 126.64px;
  top: 269.84px;
  font-family: 'DM Sans', sans-serif;
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 2.074px;
  text-transform: uppercase;
  color: #D8D8D8;
  z-index: 2;
}
.wrm-hdr-divider {
  position: absolute;
  left: 88.64px;
  top: 284.91px;
  width: 28px;
  height: 1px;
  background: #D8D8D8;
  z-index: 2;
}
.wrm-hdr-title {
  position: absolute;
  left: 85.6px;
  top: 304.02px;
  margin: 0;
  font-family: 'Anek Latin', sans-serif;
  font-weight: 300;
  font-size: 104.908px;
  line-height: 0.92;
  color: #D8D8D8;
  z-index: 2;
}

/* Top-Right Text */
.wrm-top-right-text {
  position: absolute;
  left: 1281.98px;
  top: 141.18px;
  width: 546px;
  text-align: right;
  z-index: 2;
}
.wrm-tr-line {
  font-family: 'Syne', sans-serif;
  font-size: 20px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -0.6px;
  color: rgba(197, 197, 197, 0.7);
  margin: 0;
}

/* Shared Row Elements */
.wrm-row-label {
  position: absolute;
  font-family: 'Syne', sans-serif;
  font-size: 25px;
  font-weight: 500;
  color: rgba(216, 216, 216, 0.38);
  margin: 0;
  z-index: 2;
}
.wrm-row-text {
  position: absolute;
  font-family: 'Syne', sans-serif;
  font-size: 31.25px;
  font-weight: 500;
  line-height: 1.2;
  color: #C1CBCC;
  margin: 0;
  z-index: 2;
}
.wrm-row-line {
  position: absolute;
  height: 1px;
  background: rgba(255, 255, 255, 0.2);
  z-index: 2;
}

/* Row 1 */
.wrm-row-label-1 { left: 357.09px; top: 586.8px; }
.wrm-row-text-1 { left: 531.62px; top: 578.8px; width: 850px; }
.wrm-row-line-1 { left: 266.73px; top: 692.78px; width: 1369.27px; }

/* Row 2 */
.wrm-row-label-2 { left: 117.6px; top: 734.28px; text-transform: uppercase; }
.wrm-row-text-2 { left: 365.62px; top: 728.28px; width: 850px; }
.wrm-row-line-2 { left: 117.6px; top: 842.75px; width: 1667.4px; }

/* Row 3 */
.wrm-row-label-3 { left: 453.66px; top: 887.28px; }
.wrm-row-text-3 { left: 685.88px; top: 879.28px; width: 850px; }
.wrm-row-line-3 { left: 405.86px; top: 993.22px; width: 1090.14px; }

/* Row 4 */
.wrm-row-label-4 { left: 625.76px; top: 1037.22px; }
.wrm-row-text-4 { left: 857.98px; top: 1029.22px; width: 850px; }
.wrm-row-line-4 { left: -105.54px; top: 1143.16px; width: 2115.54px; }
"""
content += new_css

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'w', encoding='utf-8') as f:
    f.write(content)
