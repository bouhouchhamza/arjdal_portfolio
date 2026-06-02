import re

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'a', encoding='utf-8') as f:
    f.write('''
/* ========================================
   Header 9 CTA
   ======================================== */
.header-cta-section {
  width: 100%;
  height: 1902px;
  background: #030303;
  position: relative;
  overflow: hidden;
}

.header-cta-left-text {
  position: absolute;
  top: 150px;
  left: -20px;
  font-family: 'Anek Gujarati', sans-serif;
  font-weight: 300;
  font-size: 232.145px;
  line-height: 0.9;
  color: rgba(216, 216, 216, 0.14);
  z-index: 1;
}

.header-cta-right-text {
  position: absolute;
  top: 550px;
  right: -20px;
  font-family: 'Anek Gujarati', sans-serif;
  font-weight: 300;
  font-size: 232.145px;
  line-height: 0.9;
  text-align: right;
  color: rgba(33, 33, 33, 0.5);
  z-index: 1;
}

.header-cta-button {
  position: absolute;
  left: 1075.6px;
  top: 1546.15px;
  width: 763px;
  height: 85px;
  border: 1px solid #DEF81D;
  border-radius: 4px;
  background: transparent;
  font-family: 'Syne', sans-serif;
  font-weight: 500;
  font-size: 14.1px;
  letter-spacing: 0.563px;
  color: #DEF81D;
  cursor: pointer;
  z-index: 2;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  text-transform: uppercase;
}

.header-cta-button:hover {
  background: rgba(222, 248, 29, 0.1);
}
''')
