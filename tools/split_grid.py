# -*- coding: utf-8 -*-
"""把 3×3 网格图拆成单张商品缩略图。
用法：python tools/split_grid.py <grid.png> <out_dir> <边距名1,名2,...名9> [size]
每个单元格自动裁掉多余白边、补成正方形白底，输出 size×size PNG。
"""
import os
import sys
from PIL import Image, ImageChops

grid, out_dir, names = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
size = int(sys.argv[4]) if len(sys.argv) > 4 else 240
assert len(names) == 9, '需要 9 个名字'

im = Image.open(grid).convert('RGB')
W, H = im.size
cw, ch = W // 3, H // 3
os.makedirs(out_dir, exist_ok=True)

WHITE = (255, 255, 255)
for i, name in enumerate(names):
    box = ((i % 3) * cw, (i // 3) * ch, ((i % 3) + 1) * cw, ((i // 3) + 1) * ch)
    cell = im.crop(box)
    diff = ImageChops.difference(cell, Image.new('RGB', cell.size, WHITE))
    bbox = diff.point(lambda p: 255 if p > 12 else 0).getbbox()
    if bbox:
        pad = 10
        bbox = (max(0, bbox[0] - pad), max(0, bbox[1] - pad),
                min(cell.width, bbox[2] + pad), min(cell.height, bbox[3] + pad))
        cell = cell.crop(bbox)
    scale = min((size - 16) / cell.width, (size - 16) / cell.height)
    cell = cell.resize((max(1, int(cell.width * scale)), max(1, int(cell.height * scale))), Image.LANCZOS)
    out = Image.new('RGB', (size, size), WHITE)
    out.paste(cell, ((size - cell.width) // 2, (size - cell.height) // 2))
    out.save(os.path.join(out_dir, name.strip() + '.png'))
    print(name.strip(), cell.size, '->', size)
