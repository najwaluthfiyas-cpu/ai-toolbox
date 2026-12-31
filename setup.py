"""Offline Python 3.9+. Copy only verified Markdown. Never overwrite."""
import os,sys,hashlib,json,platform,shutil,subprocess,re,datetime
from pathlib import Path
root=Path(__file__).resolve().parent
base=Path.home()/'.agents'/'skills'
action=sys.argv[1] if len(sys.argv)==2 else 'audit'
def check(ok,msg):
 if not ok:raise SystemExit(msg)
def guard(p):
 check(not p.is_symlink() and not (p.exists() and getattr(p.stat(),'st_file_attributes',0)&1024),f'Link refused {p}')
def digest(data):return hashlib.sha256(data).hexdigest()
def main():
 check(action in ('audit','install','verify','rollback'),'audit | install | verify | rollback')
 print(platform.platform(),platform.python_version(),Path.home(),os.getenv('CODEX_HOME',Path.home()/'.codex'),base)
 if action=='audit':
  for app in ('codex','git','node','wsl.exe'):
   exe=shutil.which(app)
   if exe and not Path(exe).resolve().is_relative_to(root):subprocess.run([exe,'--version'],timeout=15)
   else:print(app,'unavailable')
  print('skill folders',sorted(x.name for x in base.glob('*') if x.is_dir()))
 for p in [base.parent,base]:guard(p)
 items=json.loads((root/'SKILL-REGISTRY.json').read_text(encoding='utf8'))['skills']
 check(len(items)==len({s['id'].lower() for s in items})==12,'registry conflict')
 plan=[]
 for s in items:
  name=s['id'];check(re.fullmatch('[a-z][a-z0-9-]{1,63}',name),'invalid id')
  dst=base/name;src=root/'01_SKILLS'/name/'SKILL.md'
  for p in [src.parent,src,dst,dst/'SKILL.md']:guard(p)
  data=src.read_bytes()
  check(digest(data)==s['sha256'] and data.startswith(('---\nname: '+name+'\n').encode()),'invalid '+name)
  if action=='install':check(not dst.exists(),'conflict '+name)
  if action in ('rollback','verify'):
   check(dst.is_dir() and list(dst.iterdir())==[dst/'SKILL.md'] and (dst/'SKILL.md').read_bytes()==data,'missing or modified '+name)
  plan.append((dst,data))
 if action=='install':
  base.mkdir(parents=True,exist_ok=True);made=[]
  try:
   for dst,data in plan:
    dst.mkdir();made.append(dst)
    with (dst/'SKILL.md').open('xb') as f:f.write(data)
    check((dst/'SKILL.md').read_bytes()==data,'copy failure')
  except BaseException:
   for d in reversed(made):
    f=d/'SKILL.md'
    if f.exists() and f.read_bytes()==dict(plan)[d]:f.unlink()
    if not list(d.iterdir()):d.rmdir()
   raise
 elif action=='rollback':
  archive=base.parent/'toolbox-backups'/datetime.datetime.now().strftime('%Y%m%d-%H%M%S-%f')
  guard(archive.parent);archive.mkdir(parents=True)
  for dst,data in plan:dst.rename(archive/dst.name)
  print('Backup',archive)
 print(action,'PASS',len(plan))
if __name__=='__main__':main()
