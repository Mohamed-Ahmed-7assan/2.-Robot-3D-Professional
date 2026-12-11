python3 - <<'PY'
from pathlib import Path
import re

index = Path("index.html")
html = index.read_text()

import_map = '''<script type="importmap">
{
  "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.161.0/examples/jsm/"
  }
}
</script>
'''

if 'type="importmap"' not in html:
    match = re.search(r'<script\b[^>]*type=["\']module["\'][^>]*>', html, re.I)
    if match:
        html = html[:match.start()] + import_map + "\n" + html[match.start():]
    else:
        html = html.replace("</head>", import_map + "\n</head>")

index.write_text(html)

script = Path("script.js")
js = script.read_text()

js = js.replace(
    "https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js",
    "three"
)
js = js.replace(
    "https://cdn.jsdelivr.net/npm/three@0.161.0/examples/jsm/controls/OrbitControls.js",
    "three/addons/controls/OrbitControls.js"
)

script.write_text(js)

print("تم إصلاح استيراد المكتبات بنجاح.")
PY
