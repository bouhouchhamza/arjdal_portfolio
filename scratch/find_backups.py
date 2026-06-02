import json

log_path = r'C:\Users\pc\.gemini\antigravity\brain\83b645e1-a497-4693-8055-d00256926bf0\.system_generated\logs\transcript.jsonl'
matches = []

with open(log_path, 'r', encoding='utf-8') as f:
    for line in f:
        if 'export default function ' in line and ('InvestmentSection' in line or 'Pricing' in line or 'CTA' in line):
            matches.append(line)
        if '.inv-section' in line or '.pricing-section' in line:
            matches.append(line)

for idx, out in enumerate(matches[:20]):
    with open(f'c:/laragon/www/ahmed_portfolio/scratch/dump_raw_{idx}.json', 'w', encoding='utf-8') as f:
        f.write(out)

print(f'Dumped {len(matches)} raw lines to scratch.')
