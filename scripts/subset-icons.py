#!/usr/bin/env python3
"""Rebuild the Themify icon subset from the "ti-" classes used in the site.

Run from the repository root after adding a new icon:
    pip install fonttools brotli
    python3 scripts/subset-icons.py
"""
import glob
import re
import sys

from fontTools import subset

SOURCE = "themes/dot-hugo/static/plugins/themify-icons/"
CSS_OUT = "static/css/docs-themify.css"
FONT_OUT = "static/css/fonts/themify-subset.woff2"
SEARCH = [
    "content/**/*.md", "layouts/**/*.html", "themes/dot-hugo/layouts/**/*.html",
    "assets/js/*.js", "static/js/*.js", "config.toml", ".tina/*.js",
]
HEADER = """/* Themify Icons, subset for the documentation: only the icons listed here exist.
   To add one, see "Icons" in README.md. */
@font-face {
  font-family: "themify";
  src: url("fonts/themify-subset.woff2") format("woff2");
  font-weight: normal;
  font-style: normal;
  font-display: block;
}

[class^="ti-"],
[class*=" ti-"] {
  font-family: "themify";
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  text-transform: none;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

"""

with open(SOURCE + "themify-icons.css") as f:
    codes = dict(re.findall(r'\.(ti-[\w-]+):before\s*\{\s*content:\s*"\\(\w+)"', f.read()))

used = set()
for pattern in SEARCH:
    for path in glob.glob(pattern, recursive=True):
        with open(path, errors="ignore") as f:
            used |= set(re.findall(r"\bti-[a-z][a-z0-9-]*[a-z0-9]", f.read()))

unknown = sorted(used - set(codes))
if unknown:
    sys.exit("Not in Themify Icons: " + ", ".join(unknown))

options = subset.Options()
options.flavor = "woff2"
options.hinting = False
font = subset.load_font(SOURCE + "fonts/themify.ttf", options)
subsetter = subset.Subsetter(options)
subsetter.populate(unicodes=[int(codes[name], 16) for name in used])
subsetter.subset(font)
subset.save_font(font, FONT_OUT, options)

with open(CSS_OUT, "w") as f:
    f.write(HEADER)
    for name in sorted(used):
        f.write('.%s:before { content: "\\%s"; }\n' % (name, codes[name]))
print("%d icons written" % len(used))
