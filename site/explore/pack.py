"""Generate a no-server single HTML derivative of the same static prototype."""
from pathlib import Path
import json,base64,re
P=Path(__file__).resolve().parent
def uri(path):
 f=P/path;mt='image/svg+xml' if f.suffix=='.svg' else 'image/webp';return 'data:'+mt+';base64,'+base64.b64encode(f.read_bytes()).decode()
data=json.loads((P/'data.json').read_text())
for n in data['nodes']:
 if n['asset'] and n['type']=='outfit':
  n['detail']=uri(P.parents[1]/'examples'/'outfits'/Path(n['asset']).name)
 if n['asset']:n['asset']=uri(n['asset'])
html=(P/'index.html').read_text().replace('<link rel="stylesheet" href="style.css">','<style>'+ (P/'style.css').read_text() +'</style>').replace('assets/eidoma-mark.svg',uri('assets/eidoma-mark.svg'))
js=(P/'app.js').read_text()
js=re.sub(r"const d=await fetch\('data.json'\).*?;\nconst original",lambda _:'const d='+json.dumps(data,ensure_ascii=False)+';\nconst original',js,count=1,flags=re.S)
assert 'fetch(\'data.json\')' not in js
html=html.replace('<script type="module" src="app.js"></script>','<script type="module">'+js+'</script>')
import sys
out=Path(sys.argv[1]) if len(sys.argv)>1 else P/'portable.html'
out.write_text(html)
print(out, out.stat().st_size)
