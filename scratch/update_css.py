import re

css_path = "c:/laragon/www/ahmed_portfolio/src/index.css"

with open(css_path, "r", encoding="utf-8") as f:
    content = f.read()

# Locate the first block
# Starts with: /* ========================================
#               InvestmentSection — Figma Exact Rebuild
# and ends right before: /* ========================================
#                        "What's really matter" Section Styles (Grid Rebuild)

first_block_start = content.find("InvestmentSection — Figma Exact Rebuild")
if first_block_start != -1:
    # Go back to the comment start
    comment_start = content.rfind("/*", 0, first_block_start)
    
    # Find the end of the first block which is right before the "What's really matter" comment
    matter_start = content.find("\"What's really matter\" Section Styles")
    if matter_start != -1:
        comment_end = content.rfind("/*", 0, matter_start)
        print(f"Removing first block from index {comment_start} to {comment_end}")
        content = content[:comment_start] + content[comment_end:]
    else:
        print("Error: Could not find 'What's really matter' comment to end first block removal")
else:
    print("Warning: First block not found or already removed")

# Locate the second block
# Starts with: /* ========================================
#               Investment Section Rebuild Exact Layout
# and goes to the end of the file.
second_block_start = content.find("Investment Section Rebuild Exact Layout")
if second_block_start != -1:
    # Go back to the comment start
    comment_start = content.rfind("/*", 0, second_block_start)
    print(f"Truncating file at index {comment_start} to replace second block")
    content = content[:comment_start]
else:
    print("Warning: Second block not found")

# New CSS to append
new_css = """/* ========================================
   InvestmentSection - Figma Rebuild
   ======================================== */
.investment-section {
  width: 100%;
  background: #030303;
  overflow: hidden;
  position: relative;
}

.investment-canvas {
  position: relative;
  width: 1903px;
  height: 1410px;
  margin: 0 auto;
  background: #030303;
  transform-origin: top center;
}

/* Grid Lines */
.inv-line {
  position: absolute;
  background: rgba(222, 248, 29, 0.07);
  z-index: 0;
  pointer-events: none;
}

.inv-line-h1 {
  left: -508.848px;
  top: 506.211px;
  width: 1903px;
  height: 1px;
}

.inv-line-h2 {
  left: -149.398px;
  top: 1041.77px;
  width: 2517.758px;
  height: 1px;
}

.inv-line-v1 {
  left: 230.891px;
  top: -32.1172px;
  height: 1140px;
  width: 1px;
}

.inv-line-v2 {
  left: 716.82px;
  top: 125.164px;
  height: 2061px;
  width: 1px;
}

.inv-line-v3 {
  left: 1203.75px;
  top: -281.953px;
  height: 2235px;
  width: 1px;
}

.inv-line-v4 {
  left: 1692.68px;
  top: -185.109px;
  height: 1898px;
  width: 1px;
}

/* Content Base */
.inv-label-line,
.inv-eyebrow,
.inv-title,
.inv-intro-left,
.inv-intro-right,
.inv-group,
.inv-bottom-note,
.inv-talk-button {
  position: absolute;
  z-index: 2;
}

/* Top Right Label */
.inv-label-line {
  left: 1600.49px;
  top: 173.742px;
  width: 28px;
  height: 1px;
  background: #D8D8D8;
}

.inv-eyebrow {
  left: 1648.99px;
  top: 169.184px;
  font-family: 'DM Sans', sans-serif;
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 2.074px;
  text-transform: uppercase;
  color: #D8D8D8;
}

/* Title */
.inv-title {
  left: 1345px;
  top: 216px;
  font-family: 'Anek Latin', sans-serif;
  font-size: 104.9px;
  font-weight: 300;
  line-height: 90%;
  color: #D8D8D8;
  margin: 0;
}

/* Left Intro */
.inv-intro-left {
  left: 267px;
  top: 460px;
  font-family: 'Syne', sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 120%;
  color: rgba(216, 216, 216, 0.4);
}

/* Right Intro */
.inv-intro-right {
  left: 1240px;
  top: 428px;
  width: 420px;
  font-family: 'Syne', sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 120%;
  color: rgba(216, 216, 216, 0.4);
}

/* Pricing Card Groups */
.inv-group {
  top: 547px;
  position: absolute;
}

.starter-group {
  left: 267px;
  width: 415px;
}

.core-group {
  left: 753px;
  width: 416px;
}

.signature-group {
  left: 1240px;
  width: 413px;
  text-align: right;
}

/* Inside Pricing Card Groups */
.inv-group-title {
  position: absolute;
  top: 0;
  left: 0;
  margin: 0;
  font-family: 'Anek Devanagari', sans-serif;
  font-size: 62px;
  font-weight: 300;
  line-height: 90%;
  color: #D8D8D8;
}

.signature-group .inv-group-title {
  left: auto;
  right: 0;
}

.inv-group-starting-label {
  position: absolute;
  top: 147px;
  left: 0;
  font-family: 'Syne', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: rgba(216, 216, 216, 0.26);
}

.inv-group-price {
  position: absolute;
  left: 150px;
  top: 130px;
  font-family: 'Anek Devanagari', sans-serif;
  font-size: 62px;
  font-weight: 300;
  line-height: 90%;
  color: #D8D8D8;
}

/* Signature Price Block Layout (no flex) */
.signature-group .sig-price {
  left: auto;
  right: 110px;
  top: 130px;
}

.signature-group .sig-starting-label {
  left: auto;
  right: 0;
  top: 147px;
}

.inv-group-desc {
  position: absolute;
  top: 240px;
  left: 0;
  width: 100%;
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 16.5px;
  font-weight: 500;
  letter-spacing: 2.074px;
  line-height: 120%;
  text-transform: uppercase;
  color: #D8D8D8;
}

.signature-group .inv-group-desc {
  left: auto;
  right: 0;
}

.inv-group-includes {
  position: absolute;
  top: 330px;
  left: 0;
  width: 100%;
}

.signature-group .inv-group-includes {
  left: auto;
  right: 0;
}

.inv-group-includes div {
  font-family: 'Syne', sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 120%;
  color: rgba(216, 216, 216, 0.75);
  margin-top: 8px;
}

.inv-group-includes .inv-includes-label {
  margin-top: 0;
  color: rgba(216, 216, 216, 0.75);
}

.inv-group-outcome {
  position: absolute;
  top: 500px;
  left: 0;
  width: 100%;
  font-family: 'Syne', sans-serif;
  font-size: 16px;
  line-height: 120%;
}

.signature-group .inv-group-outcome {
  left: auto;
  right: 0;
}

.inv-outcome-label {
  color: #DEF81D;
}

.inv-outcome-text {
  color: rgba(216, 216, 216, 0.75);
}

/* Bottom Note */
.inv-bottom-note {
  left: 794px;
  top: 1078px;
  width: 415px;
  text-align: center;
  font-family: 'Syne', sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 120%;
  color: rgba(216, 216, 216, 0.4);
}

/* Button */
.inv-talk-button {
  left: 1240px;
  top: 1070px;
  width: 116px;
  height: 52px;
  background: #DEF81D;
  border-radius: 4px;
  border: none;
  font-family: 'DM Sans', sans-serif;
  font-size: 14.1px;
  font-weight: 500;
  letter-spacing: 0.563px;
  color: #030303;
  text-transform: none;
  cursor: pointer;
  outline: none;
}
"""

content = content.rstrip() + "\n\n" + new_css

with open(css_path, "w", encoding="utf-8") as f:
    f.write(content)

print("CSS updated successfully!")
