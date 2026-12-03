"""Rebuilds assets/fonts/Anton-Regular.ttf for the share image.

The image generator (Satori) ignores the font's rules for placing tone marks, so
letters with a dot below AND a tone, such as "Ọ́", come out wrong. Unicode has no
single character for them either. This draws each one as a ready-made glyph in the
private-use area, placed where a browser would put it. lib/og-text.ts swaps them in.

Only needed if the font changes:
  pip install fonttools uharfbuzz
  python scripts/build-og-font.py Anton-Regular.ttf assets/fonts/Anton-Regular.ttf
(source: https://github.com/google/fonts/tree/main/ofl/anton)
"""

import sys

import uharfbuzz as hb
from fontTools import subset
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

# Same order as CLUSTERS in lib/og-text.ts.
CLUSTERS = [base + tone for base in "ẸỌỊỤM" for tone in "̀́"]
FIRST_CODE = 0xE000

source, output = sys.argv[1:]
shaper = hb.Font(hb.Face(open(source, "rb").read()))
font = TTFont(source)
glyph_order = font.getGlyphOrder()

for index, cluster in enumerate(CLUSTERS):
    buffer = hb.Buffer()
    buffer.add_str(cluster)
    buffer.guess_segment_properties()
    hb.shape(shaper, buffer)

    pen = TTGlyphPen(font.getGlyphSet())
    x = 0
    for info, position in zip(buffer.glyph_infos, buffer.glyph_positions):
        assert info.codepoint, f"{cluster} is missing from the font"
        offset = (1, 0, 0, 1, x + position.x_offset, position.y_offset)
        pen.addComponent(glyph_order[info.codepoint], offset)
        x += position.x_advance

    name = f"og{index}"
    glyph = pen.glyph()
    font["glyf"][name] = glyph
    glyph.recalcBounds(font["glyf"])
    font["hmtx"][name] = (x, glyph.xMin)
    for table in font["cmap"].tables:
        if table.isUnicode():
            table.cmap[FIRST_CODE + index] = name

options = subset.Options()
options.layout_features = ["kern"]
subsetter = subset.Subsetter(options)
subsetter.populate(
    unicodes=[
        *range(0x20, 0x250),
        *range(0x300, 0x330),
        *range(0x1E00, 0x1F00),
        *range(0x2010, 0x2040),
        *range(FIRST_CODE, FIRST_CODE + len(CLUSTERS)),
    ]
)
subsetter.subset(font)
font.save(output)
