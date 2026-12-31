import importlib.util,json,pathlib,unittest,hashlib,re
ROOT=pathlib.Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('suggest',ROOT/'tools/suggest.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
cases=[
('hemat token dan kuota','context-budget'),('handoff checkpoint pindah AI','project-handoff'),
('desain dashboard dan UI','visual-product-design'),('kanvas infinite canvas pan zoom animasi 2.5D','spatial-motion'),
('uji website responsif aksesibilitas','web-quality'),('copywriting konten SEO','content-and-conversion'),
('deploy production keamanan','secure-release'),('audit repo lisensi open source','source-governance'),
('perbaiki bug invoice regression','engineering-debug'),('rekap Excel CSV laporan','data-and-documents'),
('riset metodologi scientific evidence','research-evidence'),('integrasi API MCP connector otomasi','integration-and-automation')
]
class ToolboxTest(unittest.TestCase):
 def test_registry(self):
  r=json.loads((ROOT/'SKILL-REGISTRY.json').read_text()); seen=set()
  for v in r['skills']:
   self.assertNotIn(v['id'],seen);seen.add(v['id'])
   f=ROOT/v['path']; self.assertTrue(f.is_file())
   self.assertEqual(v['sha256'],hashlib.sha256(f.read_bytes()).hexdigest())
   self.assertRegex(f.read_text(),r'(?m)^name: '+re.escape(v['id'])+r'$')
  self.assertEqual(len(seen),12)
 def test_cases(self):
  for text,expected in cases:
   with self.subTest(text=text):
    choices=m.suggest(text);self.assertTrue(choices);self.assertEqual(choices[0][1],expected);self.assertLessEqual(len(choices),3)
 def test_no_match(self):
  self.assertEqual(m.suggest('Halo selamat pagi'),[])
if __name__=='__main__':unittest.main(verbosity=2)
