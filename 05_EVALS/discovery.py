"""Probe Codex skills/list using stdio only. No model calls or persistent server."""
import json,subprocess as sp,os,pathlib,shutil,tempfile,threading
from pathlib import Path
with tempfile.TemporaryDirectory() as folder:
 env=os.environ.copy()
 if os.getenv('TOOLBOX_ISOLATED')=='1':
  env['CODEX_HOME']=str(Path(folder)/'profile')
  Path(env['CODEX_HOME']).mkdir()
 exe=shutil.which('codex')
 if not exe:raise SystemExit('Codex CLI missing')
 p=sp.Popen([exe,'app-server','--listen','stdio://'],cwd=folder,stdin=sp.PIPE,stdout=sp.PIPE,stderr=sp.DEVNULL,text=True,encoding='utf-8',env=env)
 timer=threading.Timer(25,p.kill);timer.start()
 def req(i,m,data):
  p.stdin.write(json.dumps(dict(id=i,method=m,params=data))+'\n');p.stdin.flush()
  for l in p.stdout:
   d=json.loads(l)
   if d.get('id')==i:return d['result']
  raise SystemExit('FAIL Codex app-server exited early')
 try:
  req(1,'initialize',dict(clientInfo=dict(name='toolbox_qa',version='1')))
  a=req(2,'skills/list',dict(cwds=[folder],forceReload=True))['data'][0]
  print('errors',len(a['errors']),'skills',len(a['skills']))
  ok=0
  for item in json.loads((Path(__file__).resolve().parents[1]/'SKILL-REGISTRY.json').read_text(encoding='utf8'))['skills']:
   n=item['id'];matches=[s for s in a['skills'] if s['name']==n]
   good=len(matches)==1 and matches[0]['scope']=='user' and matches[0]['enabled'] and Path(matches[0]['path']).resolve()==(Path.home()/'.agents'/'skills'/n/'SKILL.md').resolve()
   print(n,'PASS' if good else 'FAIL');ok+=good
  if ok!=12:raise SystemExit(1)
 finally:
  timer.cancel()
  if p.poll() is None:p.terminate()
  p.wait()
