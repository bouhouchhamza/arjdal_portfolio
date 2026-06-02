import re

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'r', encoding='utf-8') as f:
    content = f.read()

# Remove the old WRM section
start_idx = content.find("/* ========================================\n   \"What's really matter\" Section Styles")
if start_idx != -1:
    content = content[:start_idx]

new_css = """/* ========================================
   "What's really matter" Section Styles (Grid Rebuild)
   ======================================== */
.matter-section {
  background: #030303;
  width: 100%;
  padding: 140px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.matter-container {
  max-width: 1600px;
  margin: 0 auto;
  padding: 0 clamp(24px, 4vw, 64px);
  width: 100%;
}

/* Header Area */
.matter-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 140px;
}

.matter-header-left {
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
  padding-bottom: 12px; /* optical alignment with baseline of title */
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
  display: flex;
  flex-direction: column;
  width: 100%;
}

.matter-row {
  display: grid;
  grid-template-columns: 280px 1fr;
  column-gap: 60px;
  align-items: start;
  padding-bottom: 60px;
  margin-bottom: 60px;
  position: relative;
}

/* Divider Line */
.matter-row::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 340px; /* 280px column + 60px gap */
  width: 70%;
  height: 1px;
  background: rgba(255, 255, 255, 0.15);
}

/* Last row shouldn't have margin bottom if it's the end */
.matter-row:last-child {
  margin-bottom: 0;
}

.matter-label {
  font-family: 'Syne', sans-serif;
  font-size: 24px;
  font-weight: 500;
  color: rgba(216, 216, 216, 0.38);
  margin: 0;
  padding-top: 6px; /* align with first line of statement */
  text-transform: capitalize;
}

.matter-statement {
  font-family: 'Syne', sans-serif;
  font-size: clamp(24px, 2.2vw, 32px);
  font-weight: 400;
  line-height: 1.3;
  color: #D8D8D8;
  margin: 0;
  max-width: 900px;
}

/* Responsive Adaptations */
@media (max-width: 900px) {
  .matter-section {
    padding: 80px 0;
  }

  .matter-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 40px;
    margin-bottom: 80px;
  }
  
  .matter-header-right {
    text-align: left;
  }
  
  .matter-row {
    grid-template-columns: 1fr;
    row-gap: 16px;
    padding-bottom: 40px;
    margin-bottom: 40px;
  }
  
  .matter-row::after {
    left: 0;
    width: 100%;
  }
  
  .matter-label {
    padding-top: 0;
    font-size: 20px;
  }
  
  .matter-statement {
    font-size: 20px;
  }
}
"""
content += new_css

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'w', encoding='utf-8') as f:
    f.write(content)
