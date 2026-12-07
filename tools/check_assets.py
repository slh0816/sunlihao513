"""24001010513 孙立豪 —— 资源完整性自检：扫描 HTML/JS/JSON 中引用的本地文件是否存在"""
import os
import re
import sys
import glob

root = sys.argv[1]
missing = []

pat_attr = re.compile(r'(?:href|src)="([^"#:]+\.(?:html|css|js|png|jpe?g|svg|gif|json))"')
pat_img = re.compile(r'"(images/[^"]+)"')
pat_page = re.compile(r'"([\w-]+\.html)')

for f in sorted(glob.glob(os.path.join(root, '*.html'))):
    txt = open(f, encoding='utf-8').read()
    for m in pat_attr.findall(txt):
        if not os.path.exists(os.path.join(root, m)):
            missing.append((os.path.basename(f), m))

for f in sorted(glob.glob(os.path.join(root, 'data', '*.json'))) + sorted(glob.glob(os.path.join(root, 'js', '*.js'))):
    txt = open(f, encoding='utf-8').read()
    for m in pat_img.findall(txt):
        if not os.path.exists(os.path.join(root, m)):
            missing.append((f, m))
    for m in pat_page.findall(txt):
        if not os.path.exists(os.path.join(root, m)):
            missing.append((f, m))

print('MISSING:', len(missing))
for src, ref in sorted(set(missing)):
    print('  ', src, '->', ref)
