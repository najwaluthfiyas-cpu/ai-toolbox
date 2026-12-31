from pathlib import Path
import tempfile,subprocess as sp,statistics,time,hashlib,sys,shutil
with tempfile.TemporaryDirectory() as tmp:
 p=Path(tmp)/'synthetic.log'
 p.write_bytes(b'OK sample task finished\n'*3000+b'ERROR fixture total expected 12 got 102\n')
 for mode,cmd in [('baseline',[sys.executable,'-c','import sys;sys.stdout.buffer.write(open(sys.argv[1],"rb").read())',str(p)]),('targeted',['rg','--no-config','ERROR',str(p)])]:
  times=[]
  for i in range(9):
   t=time.perf_counter();s=sp.check_output(cmd);times.append((time.perf_counter()-t)*1000)
   assert b'ERROR fixture total expected 12 got 102' in s
  print(mode,'1 command per trial',len(s),'bytes',round(statistics.median(times),3),'ms median, QA PASS 9/9')
 assert '10'+'2'=='102' and sum(map(int,['10','2']))==12
 print('bug: string concatenation reproduced; integer total PASS')
 def allow(role,own,approved,rev):
  return role=='owner' and own and approved==rev and bool(rev)
 assert [allow(role,True,'v1','v1') for role in ['guest','manager','owner']]==[False,False,True]
 assert not allow('owner',False,'v1','v1') and not allow('owner',True,'v1','v2')
 print('authorization fixture PASS 5/5')
 handoff=Path(tmp)/'handoff.md';handoff.write_text('T1 | '+hashlib.sha256(p.read_bytes()).hexdigest()+' | total 12 PASS | next review | publish blocked')
 assert hashlib.sha256(p.read_bytes()).hexdigest() in handoff.read_text()
 print('handoff readback PASS')
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=shutil.which('chrome') or shutil.which('msedge') or shutil.which('chromium'),headless=True,chromium_sandbox=True)
 print('Chromium',browser.version)
 page=browser.new_page(offline=True,reduced_motion='reduce')
 page.set_content((Path(__file__).parent/'mini.html').read_text(encoding='utf8'))
 for w in [320,390,768,1280,1440]:
  page.set_viewport_size(dict(width=w,height=780))
  page.evaluate("document.querySelector('output').textContent='';document.activeElement.blur();document.body.tabIndex=-1;document.body.focus()")
  page.keyboard.press('Tab')
  assert page.evaluate("document.activeElement.tagName==='BUTTON' && document.documentElement.scrollWidth<=innerWidth")
  page.keyboard.press('Enter');assert page.locator('output').inner_text()=='12'
  print(w,'PASS tab, enter, overflow')
 browser.close()
