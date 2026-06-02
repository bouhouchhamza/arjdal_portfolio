import re

with open('c:/laragon/www/ahmed_portfolio/src/App.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Remove imports
content = re.sub(r"import InvestmentSection from '\./components/InvestmentSection';\n", "", content)
content = re.sub(r"import Pricing from '\./components/Pricing';\n", "", content)
content = re.sub(r"import CTA from '\./components/CTA';\n", "import HeaderCTA from './components/HeaderCTA';\n", content)

# 2. Re-arrange and remove wrapper.
# Find the Values component to preserve it
values_match = re.search(r"(\s*\{\/\* Interactive Values Grid \*\/\}\n\s*<Values \/>)", content)
if values_match:
    values_str = values_match.group(1)
    
    # We want to replace the whole block starting from the investment-matter-wrapper
    # down to <Footer />
    
    # Let's locate the wrapper
    wrapper_start = content.find('{/* Shared Wrapper for Investment and Values */}')
    footer_idx = content.find('<Footer />')
    
    if wrapper_start != -1 and footer_idx != -1:
        new_layout = f"""{values_str}

        {{/* Brand Ticker Section */}}
        <BrandTicker />

        {{/* New Header 9 CTA */}}
        <HeaderCTA />

        """
        
        # Replace everything between the wrapper start and Footer with our new layout
        content = content[:wrapper_start] + new_layout + content[footer_idx:]

with open('c:/laragon/www/ahmed_portfolio/src/App.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
