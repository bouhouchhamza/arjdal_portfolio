import re

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'r', encoding='utf-8') as f:
    content = f.read()

# Remove Shared Sections Wrapper and bridge-line
content = re.sub(r'/\* ========================================\s*Shared Sections Wrapper\s*======================================== \*/\s*\.investment-matter-wrapper \{[^}]+\}\s*\.bridge-line \{[^}]+\}', '', content)

# Remove Investment Section and Canvas and all lines
# This might be tricky via regex, so we'll look for the Investment Price Breakdown block
content = re.sub(r'/\* ========================================\s*Investment Price Breakdown\s*======================================== \*/.*?/\* ========================================\s*End Investment Price Breakdown\s*======================================== \*/', '', content, flags=re.DOTALL)

# Let's check if the comment markers exist, if not we'll use a brute force approach for classes
classes_to_remove = [
    r'\.inv-section\b[^}]*\}',
    r'\.inv-canvas\b[^}]*\}',
    r'\.inv-line\b[^}]*\}',
    r'\.inv-line-v1\b[^}]*\}',
    r'\.inv-line-v2\b[^}]*\}',
    r'\.inv-line-v3\b[^}]*\}',
    r'\.inv-line-v4\b[^}]*\}',
    r'\.inv-line-h1\b[^}]*\}',
    r'\.inv-line-h2\b[^}]*\}',
    r'\.inv-hdr\b[^}]*\}',
    r'\.inv-hdr-label\b[^}]*\}',
    r'\.inv-hdr-divider\b[^}]*\}',
    r'\.inv-hdr-title\b[^}]*\}',
    r'\.inv-hdr-title2\b[^}]*\}',
    r'\.inv-cols\b[^}]*\}',
    r'\.inv-col\b[^}]*\}',
    r'\.inv-col-title\b[^}]*\}',
    r'\.inv-col-price\b[^}]*\}',
    r'\.inv-col-desc\b[^}]*\}',
    r'\.inv-features\b[^}]*\}',
    r'\.inv-feature\b[^}]*\}',
    r'\.inv-plus\b[^}]*\}',
    r'\.inv-btn\b[^}]*\}',
    r'\.inv-btn::before[^}]*\}',
    r'\.inv-btn:hover[^}]*\}',
    r'\.inv-btn:hover::before[^}]*\}',
    r'\.investment-matter-wrapper\b[^}]*\}',
    r'\.bridge-line\b[^}]*\}',
    
    # Pricing Service Systems
    r'\.pricing-section\b[^}]*\}',
    r'\.pricing-grid\b[^}]*\}',
    r'\.pricing-card\b[^}]*\}',
    r'\.pricing-card:hover\b[^}]*\}',
    r'\.pricing-header\b[^}]*\}',
    r'\.pricing-title\b[^}]*\}',
    r'\.pricing-amount\b[^}]*\}',
    r'\.pricing-duration\b[^}]*\}',
    r'\.pricing-features\b[^}]*\}',
    r'\.pricing-feature\b[^}]*\}',
    r'\.pricing-feature-icon\b[^}]*\}',
    r'\.pricing-button\b[^}]*\}',
    r'\.pricing-button:hover\b[^}]*\}',
    
    # CTA Styles
    r'\.cta-section\b[^}]*\}',
    r'\.cta-content\b[^}]*\}',
    r'\.cta-title\b[^}]*\}',
    r'\.cta-subtitle\b[^}]*\}',
    r'\.cta-button\b[^}]*\}',
    r'\.cta-button:hover\b[^}]*\}',
    r'\.cta-button::before[^}]*\}',
    r'\.cta-button:hover::before[^}]*\}',
]

for cls in classes_to_remove:
    content = re.sub(cls, '', content, flags=re.MULTILINE)
    
# Remove orphaned media queries related to these blocks if they are simple
content = re.sub(r'@media \(max-width:\s*\d+px\)\s*\{\s*\}', '', content)

with open('c:/laragon/www/ahmed_portfolio/src/index.css', 'w', encoding='utf-8') as f:
    f.write(content)
