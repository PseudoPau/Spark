import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

REPO=Path(__file__).resolve().parents[1]

class ExportTest(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root=Path(self.temp.name)
        for name in ['scripts','writings','assets']:
            shutil.copytree(REPO/name,self.root/name)
        shutil.copyfile(REPO/'collections.json',self.root/'collections.json')

    def run_build(self,*args):
        return subprocess.run([sys.executable,str(self.root/'scripts/build.py'),*args],capture_output=True,text=True)

    def files(self):
        return {p.relative_to(self.root/'exports/graybox').as_posix():p.read_bytes() for p in (self.root/'exports/graybox').rglob('*') if p.is_file()}

    def test_portable_export_and_selected_sources(self):
        self.assertEqual(self.run_build().returncode,0)
        self.assertEqual(self.run_build('--check').returncode,0)
        data=self.files();manifest=json.loads(data['manifest.json'])
        for name,digest in manifest['files'].items():
            self.assertEqual(hashlib.sha256(data[name]).hexdigest(),digest)
        reader=json.loads(data['content.json'])
        self.assertEqual(len(reader['chapters']),8)
        self.assertFalse(any('TEXT-PLAN' in name or 'notes/' in name for name in data))
        self.assertIn('assets/event-coordinate-map.png',data)

    def test_stale_sources_are_detected_without_rewriting_old_export(self):
        self.assertEqual(self.run_build().returncode,0)
        before=self.files()
        file=self.root/'writings/graybox/01-discipline-and-agency.md'
        file.write_text(file.read_text()+'\nA new observation.\n')
        self.assertNotEqual(self.run_build('--check').returncode,0)
        self.assertEqual(before,self.files())
        self.assertEqual(self.run_build().returncode,0)
        self.assertNotEqual(before,self.files())

    def test_failed_build_keeps_last_complete_export(self):
        self.assertEqual(self.run_build().returncode,0)
        before=self.files()
        file=self.root/'writings/graybox/01-discipline-and-agency.md'
        file.write_text(file.read_text()+'\n[Unsupported external prose link](https://example.com)\n')
        self.assertNotEqual(self.run_build().returncode,0)
        self.assertEqual(before,self.files())

if __name__=='__main__': unittest.main()
