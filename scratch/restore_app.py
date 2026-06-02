import re

with open('c:/laragon/www/ahmed_portfolio/src/App.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Add imports
imports_to_add = """import InvestmentSection from './components/InvestmentSection';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
"""
content = re.sub(r'(import Footer from \'\./components/Footer\';\n)', r'\1' + imports_to_add, content)

# Remove HeaderCTA import
content = content.replace("import HeaderCTA from './components/HeaderCTA';\n", "")

# We need to replace the new layout with the old wrapper layout
# Locate where Process is, and Footer is
process_idx = content.find('{/* Creative Methodology Cards */}')
footer_idx = content.find('<Footer />')

old_layout = """{/* Creative Methodology Cards */}
        <Process />

        {/* Shared Wrapper for Investment and Values */}
        <div className="investment-matter-wrapper">
          <div className="bridge-line"></div>
          
          {/* Investment Price Breakdown */}
          <InvestmentSection />

          {/* Interactive Values Grid */}
          <Values />
        </div>

        {/* Brand Ticker Section */}
        <BrandTicker />

        {/* Pricing Service Systems */}
        <Pricing />

        {/* Let's Talk CTA */}
        <CTA />

        """

content = content[:process_idx] + old_layout + content[footer_idx:]

with open('c:/laragon/www/ahmed_portfolio/src/App.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
