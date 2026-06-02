import json
import os

transcript_path = r'C:\Users\pc\.gemini\antigravity\brain\83b645e1-a497-4693-8055-d00256926bf0\.system_generated\logs\transcript.jsonl'
svg_content = None

with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            data = json.loads(line)
            # Find the user's latest input that contains the SVG
            if data.get('source') == 'USER_EXPLICIT' and 'type' in data and data['type'] == 'USER_INPUT':
                content = data.get('content', '')
                if '<svg width="1905" height="1415"' in content:
                    start = content.find('<svg width="1905"')
                    end = content.rfind('</svg>') + 6
                    if start != -1 and end != -1:
                        svg_content = content[start:end]
        except Exception as e:
            pass

if svg_content:
    component_code = f"""export default function MatterSection() {{
  return (
    <section className="matter-section" id="values">
      <div className="matter-svg-wrapper">
        {{/* The exact Figma SVG */}}
        {svg_content}
      </div>
    </section>
  );
}}
"""
    with open('c:/laragon/www/ahmed_portfolio/src/components/MatterSection.tsx', 'w', encoding='utf-8') as f:
        f.write(component_code)
    print("Successfully extracted SVG and created MatterSection.tsx")
else:
    print("Could not find the SVG in the transcript.")
