"""Optional offline keyword helper (not AI, not authoritative, never executes code)."""
import json, pathlib, sys, re, unicodedata
root=pathlib.Path(__file__).resolve().parents[1]
def normalize(s):
 return ' '.join(re.findall(r'\w+(?:\.\w+)?',unicodedata.normalize('NFKC',s).casefold()))
def suggest(task):
 data=json.loads((root/'SKILL-REGISTRY.json').read_text())
 text=' '+normalize(task)+' '
 scored=[]
 for skill in data['skills']:
  hits=[kw for kw in skill['triggers'] if ' '+normalize(kw)+' ' in text]
  score=sum(1+len(normalize(word).split()) for word in hits)
  if score: scored.append((score,skill['id'],hits))
 return sorted(scored,key=lambda x:(-x[0],x[1]))[:3]
if __name__=='__main__':
 print(json.dumps([{'skill':ident,'matched':hits,'score':score} for score,ident,hits in suggest(' '.join(sys.argv[1:]))],ensure_ascii=False,indent=2))
