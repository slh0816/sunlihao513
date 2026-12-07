"""裁掉整页截图两侧的留白，只保留 480px 手机壳区域。
用法：python tools/crop_shell.py <src> <dst> [viewport_css_width]
"""
import sys
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
view_w = float(sys.argv[3]) if len(sys.argv) > 3 else 643.2
app_w = 480

im = Image.open(src)
scale = im.size[0] / view_w
left = int(((view_w - app_w) / 2) * scale)
im.crop((left, 0, left + int(app_w * scale), im.size[1])).save(dst)
print(f'{dst} {im.size} -> scale={scale:.3f}')
