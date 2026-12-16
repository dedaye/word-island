"""Refresh the offline manifest and produce a self-contained mobile HTML file."""
from pathlib import Path
import base64, hashlib, json, re
root = Path(__file__).resolve().parents[1]
def read(name):
    return (root / name).read_text(encoding='utf-8')
files = ['index.html','island.webmanifest'] + sorted(
    path.relative_to(root).as_posix() for folder in ('src','assert')
    for path in (root/folder).rglob('*') if path.is_file() and not path.name.startswith('.'))
digest = hashlib.sha256()
for name in files:
    digest.update(name.encode())
    digest.update((root/name).read_bytes())
manifest = "const version=prefix+'"+digest.hexdigest()[:16]+"'\nconst assets="+json.dumps(files,indent=2)+".map(x=>new URL(x,self.registration.scope).href)\n"
worker = read('sw.js')
worker = worker[:worker.index('const version')] + manifest + worker[worker.index('self.addEventListener'):]
(root/'sw.js').write_text(worker,encoding='utf-8')
assets = {}
for name in files:
    if name.startswith('assert/'):
        data = base64.b64encode((root/name).read_bytes()).decode()
        assets[name]='data:image/'+Path(name).suffix[1:]+';base64,'+data
def css(m):
    def embed(match):
        return 'url('+assets.pop('assert/'+match[1])+')'
    return '<style>'+re.sub(r'url\(["\x27]?\.\./\.\./assert/([^"\x27)]+)["\x27]?\)',embed,read(m[1]))+'</style>'
html = re.sub(r'<link\s+rel="manifest"[^>]*>', '', read('index.html'))
html = re.sub(r'<link\s+rel="stylesheet"\s+href="([^"]+)"\s*/?>',css,html)
def js(m):
    source=read(m[1])
    return '<script>\n'+source+'\n</script>'
html = re.sub(r'<script src="([^"]+)"></script>',js,html)
html = html.replace('<body>','<body><script>const embedded='+json.dumps(assets)+'</script>')
from html import escape
notice = '<details style="padding:12px;text-align:center"><summary>© 2026 dedaye · 禁止商用及二次修改 · 查看许可</summary><pre style="white-space:pre-wrap;text-align:left;overflow-wrap:anywhere">'+escape(read('LICENSE'))+'</pre></details>'
html = html.replace('</body>',notice+'</body>')
assert '<link' not in html and '<script src=' not in html
(root/'dist').mkdir(exist_ok=True)
(root/'dist/WordIsland-2.3.html').write_text(html,encoding='utf-8')
