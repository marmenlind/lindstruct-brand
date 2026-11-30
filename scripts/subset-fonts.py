"""Build the web font from the preserved Google Fonts source."""
from pathlib import Path
import json
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parent.parent
font_config = json.loads((root / 'typography.json').read_text())['fonts']['display']
families = [
    ("roboto-flex", "RobotoFlex", {
        "wght": (400, 800), "wdth": (60, 151),
        "opsz": (14, 120), "GRAD": (-50, 0),
        "XTRA": tuple(font_config['customAxes']['XTRA']),
    }),
]
for folder, name, limits in families:
    font = TTFont(root / f"source/fonts/{folder}/{name}.ttf")
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=list(range(0x0000, 0x0100)) + [0x0131, 0x0152, 0x0153, 0x02BB, 0x02BC, 0x20AC] + list(range(0x2000, 0x2070)))
    subsetter.subset(font)
    # Pin unused axes to their defaults; keep the complete originals archived.
    axes = {axis.axisTag: axis.defaultValue for axis in font["fvar"].axes}
    axes.update(limits)
    font = instantiateVariableFont(font, axes, inplace=True)
    font.flavor = "woff2"
    font.recalcTimestamp = False
    target = root / f"fonts/{name}-latin.woff2"
    font.save(target)
    print(f"{target.name}: {target.stat().st_size:,} bytes")
