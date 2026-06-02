import json
import os

transcript_path = r'C:\Users\pc\.gemini\antigravity\brain\83b645e1-a497-4693-8055-d00256926bf0\.system_generated\logs\transcript.jsonl'

with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            data = json.loads(line)
            if data.get('source') == 'USER_EXPLICIT':
                content = data.get('content', '')
                if '<svg' in content:
                    print(f"Found <svg> in user message. Total length: {len(content)}")
                    start = content.find('<svg')
                    print("Start tag:", content[start:start+100])
                    end = content.find('</svg>')
                    if end != -1:
                        print(f"Found closing </svg> tag at {end}")
                    else:
                        print("NO CLOSING TAG FOUND")
                    print("Last 100 chars:", content[-100:])
                    print("------------------------")
        except Exception as e:
            pass
