import re

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find("/* ========================================\n   \"What's really matter\" Section Styles (Grid Rebuild)")
if start_idx != -1:
    content = content[:start_idx]

new_css = """/* ========================================
   "What's really matter" Section Styles (Grid Rebuild)
   ======================================== */
.matter-section {
  position: relative;
  background: #030303;
  width: 100%;
  height: 900px; /* Exact height requested */
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.matter-container {
  max-width: 1600px;
  margin: 0 auto;
  position: relative;
  width: 100%;
  height: 100%;
}

/* Header Area */
.matter-header {
  position: absolute;
  top: 100px; /* Moved up slightly */
  left: 0;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-start; /* Changed to start to allow individual control */
}

.matter-header-left {
  padding-left: 4vw; /* Moved left to 4vw */
  max-width: 800px;
}

.matter-eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 2.074px;
  text-transform: uppercase;
  color: #D8D8D8;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.matter-eyebrow-line {
  width: 28px;
  height: 1px;
  background: #D8D8D8;
}

.matter-title {
  font-family: 'Anek Latin', sans-serif;
  font-weight: 300;
  font-size: clamp(52px, 5.5vw, 105px);
  line-height: 0.92;
  color: #D8D8D8;
  margin: 0;
  letter-spacing: -0.02em;
}

.matter-header-right {
  max-width: 500px;
  text-align: right;
  padding-right: 4vw; /* Move more right */
  margin-top: 40px; /* Adjust alignment against title */
}

.matter-desc {
  font-family: 'Syne', sans-serif;
  font-size: 20px;
  line-height: 1.2;
  letter-spacing: -0.6px;
  color: rgba(197, 197, 197, 0.7);
  margin: 0;
}

/* Rows Area */
.matter-rows {
  position: absolute;
  top: 42%;
  left: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.matter-row {
  display: grid;
  align-items: start;
  padding-bottom: 30px;
  margin-bottom: 30px;
  position: relative;
}

/* Base line style */
.matter-row::after {
  content: '';
  position: absolute;
  bottom: 0;
  height: 1px;
  background: rgba(255, 255, 255, 0.15);
}

.matter-row:last-child {
  margin-bottom: 0;
}

.matter-label {
  grid-column: 2;
  font-family: 'Syne', sans-serif;
  font-size: clamp(13px, 1vw, 14px); /* Scaled sizing requested */
  font-weight: 500;
  color: rgba(216, 216, 216, 0.4); /* Muted text */
  margin: 0;
  padding-top: 4px; /* align with first line of statement */
  text-transform: capitalize;
}

.matter-statement {
  grid-column: 3;
  font-family: 'Syne', sans-serif;
  font-size: clamp(16px, 1.25vw, 18px); /* Specific size requested */
  font-weight: 400;
  line-height: 1.4;
  color: #D8D8D8;
  margin: 0;
  padding-right: 4vw; /* Keep text away from absolute edge */
}

/* Specific Staggered Alignments */
.matter-row-1 {
  grid-template-columns: 18% 9% 1fr;
}
.matter-row-1::after { left: 14%; width: 86%; }

.matter-row-2 {
  grid-template-columns: 7% 11% 1fr;
}
.matter-row-2::after { left: 5%; width: 95%; }

.matter-row-3 {
  grid-template-columns: 25% 11% 1fr;
}
.matter-row-3::after { left: 22%; width: 78%; }

.matter-row-4 {
  grid-template-columns: 35% 12% 1fr;
}
.matter-row-4::after { left: -6%; width: 82%; }


/* Responsive Adaptations */
@media (max-width: 900px) {
  .matter-section {
    height: auto;
  }
  .matter-container {
    padding: 80px 24px;
  }

  .matter-header {
    position: static;
    flex-direction: column;
    align-items: flex-start;
    gap: 40px;
    margin-bottom: 60px;
  }
  
  .matter-header-left, .matter-header-right {
    padding: 0;
    margin: 0;
    max-width: 100%;
    text-align: left;
  }
  
  .matter-rows {
    position: static;
  }
  
  .matter-row {
    grid-template-columns: 1fr;
    row-gap: 8px;
    padding-bottom: 30px;
    margin-bottom: 30px;
  }
  
  .matter-label, .matter-statement {
    grid-column: 1;
    padding: 0;
  }
  
  .matter-row::after {
    left: 0;
    width: 100%;
  }
}
"""
content += new_css

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'w', encoding='utf-8') as f:
    f.write(content)
