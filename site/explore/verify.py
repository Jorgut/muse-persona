from pathlib import Path
from collections import Counter
import json,re,hashlib
P=Path(__file__).resolve().parent;ROOT=P.parents[1]
d=json.loads((P/'data.json').read_text());a=d['nodes'];by={n['id']:n for n in a}
assert d['sampleOnly'] and len(a)==len(by)==35
assert Counter(n['type'] for n in a)=={'character':5,'outfit':17,'portrait':5,'pose':8}
assert [(n['name'],n['height'],n['age'],n['shoe']) for n in a if n['type']=='character']==[('Masha',170,26,'38–39'),('Katrina',173,28,'38–39'),('Vadim',175,34,'40'),('Dasha',178,27,'39–40'),('Liam',178,32,'42')]
assert len(re.findall(r'^\d+\. ',(ROOT/'PRINCIPLES.md').read_text(),re.M))==35
assert all(n['type']!='character' or n['y']==0 for n in a)
assert all(n['asset'] is None or (P/n['asset']).is_file() for n in a)
assert all(n['source'] is None or (ROOT/n['source']).is_file() for n in a)
assert sum(n['asset'] is None for n in a)==11
assert hashlib.sha256((P/'assets/eidoma-mark.svg').read_bytes()).hexdigest()=='2429aecefe0b9f26795810e8a1e01ffaa78f8377d2abce70207e79b0a03ee6f7'
print('PASS: unique 35 sample nodes, exact canon, 35 principles, shared ground, all 24 assets/11 placeholders, approved mark SHA256')
