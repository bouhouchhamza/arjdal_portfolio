import re

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Replace the inv-rebuilt-wrapper block
css = re.sub(
    r'\.inv-rebuilt-wrapper\s*\{[^}]+\}',
    r'.inv-rebuilt-wrapper {\n  width: 100%;\n  height: 780px; /* smaller height */\n  background: #030303;\n  position: relative;\n  overflow: visible;\n  color: #D8D8D8;\n  font-family: \'Inter\', sans-serif;\n  box-sizing: border-box;\n}',
    css
)

# Move Content up
css = re.sub(r'\.inv-rebuilt-header\s*\{\s*position:\s*absolute;\s*top:\s*230px;\s*width:\s*100%;\s*\}', r'.inv-rebuilt-header {\n  position: absolute;\n  top: 150px;\n  width: 100%;\n}', css)
css = re.sub(r'\.inv-rebuilt-title-area\s*\{\s*position:\s*absolute;\s*top:\s*100px;\s*right:\s*12%;\s*text-align:\s*right;\s*\}', r'.inv-rebuilt-title-area {\n  position: absolute;\n  top: 120px;\n  right: 12%;\n  text-align: right;\n  z-index: 5;\n}', css)
css = re.sub(r'\.inv-rebuilt-columns\s*\{\s*position:\s*absolute;\s*top:\s*310px;\s*width:\s*100%;\s*display:\s*flex;\s*\}', r'.inv-rebuilt-columns {\n  position: absolute;\n  top: 250px;\n  width: 100%;\n  display: flex;\n}', css)
css = re.sub(r'\.inv-rebuilt-footer\s*\{\s*position:\s*absolute;\s*top:\s*700px;\s*width:\s*100%;\s*\}', r'.inv-rebuilt-footer {\n  position: absolute;\n  top: 650px;\n  width: 100%;\n}', css)

# Make Investment Title normal size if it was too high/cut off
css = re.sub(r'\.inv-rebuilt-title\s*\{\s*font-family:\s*\'Syne\', sans-serif;\s*font-size:\s*72px;\s*font-weight:\s*400;\s*color:\s*#D8D8D8;\s*margin:\s*0;\s*transform:\s*translateX\(10%\);\s*\}', r'.inv-rebuilt-title {\n  font-family: \'Syne\', sans-serif;\n  font-size: 64px;\n  font-weight: 400;\n  color: #D8D8D8;\n  margin: 0;\n}', css)

# Remove bullets from lists
# Find `.inv-rebuilt-includes li::before { ... }` and remove it
css = re.sub(r'\.inv-rebuilt-includes li::before\s*\{[^}]+\}', '', css)
# Also remove padding-left from li
css = re.sub(r'\.inv-rebuilt-includes li\s*\{\s*margin-bottom:\s*5px;\s*line-height:\s*1\.4;\s*\}', r'.inv-rebuilt-includes li {\n  margin-bottom: 5px;\n  line-height: 1.4;\n  padding-left: 0;\n}', css)
# Fix if padding-left was directly in there before
css = re.sub(r'\.inv-rebuilt-includes li\s*\{\s*margin-bottom:\s*5px;\s*line-height:\s*1\.4;\s*padding-left:\s*12px;\s*\}', r'.inv-rebuilt-includes li {\n  margin-bottom: 5px;\n  line-height: 1.4;\n  padding-left: 0;\n}', css)


# Fix outcome overlap
css = re.sub(r'\.inv-rebuilt-outcome\s*\{\s*font-size:\s*10px;\s*color:\s*rgba\(216,216,216,0\.8\);\s*margin:\s*0;\s*\}', r'.inv-rebuilt-outcome {\n  font-size: 10px;\n  color: rgba(216,216,216,0.8);\n  margin: 20px 0 0 0;\n  padding-top: 15px;\n  border-top: 1px solid rgba(255,255,255,0.05);\n}', css)

# Fix Button
css = re.sub(
    r'\.inv-rebuilt-button\s*\{[^}]+\}',
    r'.inv-rebuilt-button {\n  background: #DEF81D;\n  color: #030303;\n  border: none;\n  padding: 8px 16px;\n  border-radius: 4px;\n  font-family: \'Inter\', sans-serif;\n  font-size: 11px;\n  font-weight: 500;\n  cursor: pointer;\n  text-transform: none;\n}',
    css
)

# Fix bottom note and footer right centering
css = re.sub(
    r'\.footer-content-right\s*\{[^}]+\}',
    r'.footer-content-right {\n  position: absolute;\n  left: 37.68%;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 30px;\n  width: calc(61% - 37.68%);\n  padding: 0 15px;\n}',
    css
)

css = re.sub(r'\.inv-rebuilt-note\s*\{\s*font-size:\s*10px;\s*color:\s*rgba\(216,216,216,0\.5\);\s*line-height:\s*1\.4;\s*text-align:\s*right;\s*margin-right:\s*30px;\s*\}', r'.inv-rebuilt-note {\n  font-size: 10px;\n  color: rgba(216,216,216,0.5);\n  line-height: 1.4;\n  text-align: right;\n  margin-right: 0;\n}', css)


with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'w', encoding='utf-8') as f:
    f.write(css)
