import glob
import re
import os

def fix_css_files():
    pattern = re.compile(r'rgba\(var\((--[\w-]+-hsl)\),\s*([^)]+)\)')
    css_files = glob.glob('src/**/*.css', recursive=True)
    
    for file_path in css_files:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
            
        new_content, count = pattern.subn(r'hsla(var(\1), \2)', content)
        
        if count > 0:
            print(f"Fixed {count} matches in {file_path}")
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(new_content)

if __name__ == '__main__':
    fix_css_files()
