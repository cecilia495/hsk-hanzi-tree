"""Fail-closed release build. Use --local-preview only for private local QA."""
import json,shutil,sys,subprocess
from pathlib import Path
r=Path(__file__).resolve().parents[1]
rights=json.loads((r/'release-rights.json').read_text())
if '--local-preview' not in sys.argv:
 if rights.get('publisher_release_approved') is not True or not rights.get('publisher_release_evidence','').strip():
  raise SystemExit('PUBLIC RELEASE BLOCKED: publisher approval is missing.')
 if rights.get('original_glosses_owner_confirmed') is not True:raise SystemExit('Missing gloss rights confirmation')
subprocess.run([sys.executable,str(r/'scripts/validate.py')],check=True)
subprocess.run(['node',str(r/'scripts/validate-upgrade.cjs')],check=True)
out=r/'_site'
if out.exists():shutil.rmtree(out)
out.mkdir()
for name in ['index.html','style.css','app.js','upgrade-model.js','upgrade.js','THIRD-PARTY-NOTICES.txt','UPGRADE-DATA-NOTES.txt']:
 shutil.copyfile(r/name,out/name)
for name in ['assets','licenses','data']:
 shutil.copytree(r/name,out/name)
(out/'.nojekyll').touch()
assert not any('hsk-kaiti' in str(p) for p in out.rglob('*'))
print('Built static site:',out)
