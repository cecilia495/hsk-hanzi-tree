"""Run with Python 3; standard library only. Does not modify the database."""
import json,hashlib,re,base64
from pathlib import Path
from html.parser import HTMLParser
root=Path(__file__).resolve().parents[1]
d=json.loads((root/'data/hsk.json').read_text());cs=d['characters'];ws=d['words'];wm={w['id']:w for w in ws}
assert (len(cs),len(ws),len(wm),sum(len(c['word_ids']) for c in cs))==(3088,11000,11000,21560)
assert len({c['character'] for c in cs})==3088
assert cs==sorted(cs,key=lambda c:(-c['coverage_frequency'],int(str(c['level']).split('-')[0]),c['number']))
assert all(c['frequency_rank']==i+1 and len(set(c['word_ids']))==c['coverage_frequency'] for i,c in enumerate(cs))
assert all(i in wm and c['character'] in wm[i]['word'] for c in cs for i in c['word_ids'])
assert {i for c in cs for i in c['word_ids']}==set(wm)
assert hashlib.sha256((root/'data/hsk.json').read_bytes()).hexdigest()=='524229f5000c066ba8f9f9e07cb143dfae35f080d7f2b90ed3e894671c723b6e'
print('PASS: 3088 characters; 11000 unique entries; 21560 links; ranks; frequencies; exact V27 data SHA-256.')

assert not (root/'assets/hsk-kaiti.ttf').exists()
assert hashlib.sha256((root/'assets/lxgw-wenkai-web.woff2').read_bytes()).hexdigest()=='12e4b2d513154eef2784b519c7ce336822c0052d5caa28986e99f0ea6d3a5958'
assert (root/'licenses/LXGW-OFL.txt').exists()
print('PASS: approved web font checksum; OFL present; old font absent.')
