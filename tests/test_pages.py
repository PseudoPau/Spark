"""Public package boundaries are explicit: new repository files never publish implicitly."""
import json
import importlib.util
from pathlib import Path
import shutil
import tempfile
import unittest

REPO = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('spark_pages', REPO / 'scripts/build-pages.py')
pages = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pages)

class PagesTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name).resolve() / 'repo'
        self.root.mkdir()
        for name in ['editorial-preview', 'exports', 'public']:
            shutil.copytree(REPO / name, self.root / name)
        self.previous_root, self.previous_export = pages.ROOT, pages.EXPORT
        pages.ROOT, pages.EXPORT = self.root, self.root / 'exports/graybox'
        self.addCleanup(self.restore)
        self.output = Path(self.temp.name) / 'site'

    def restore(self):
        pages.ROOT, pages.EXPORT = self.previous_root, self.previous_export

    def test_package_is_allowlisted_and_contains_all_split_assets(self):
        (self.root / 'editorial-preview/private-note.md').write_text('must not publish')
        pages.build(self.output)
        actual = {p.relative_to(self.output).as_posix() for p in self.output.rglob('*') if p.is_file()}
        expected = {'index.html', '.nojekyll', 'reader/typography.css'} | {
            'editorial-preview/' + name for name in pages.PUBLICATION
        } | {'exports/graybox/' + name for name in pages.PUBLIC}
        self.assertEqual(actual, expected)
        self.assertFalse(any('editor/' in p or 'private' in p for p in actual))
        with self.assertRaises(FileExistsError):
            pages.build(self.output)

    def test_stale_quotation_cannot_publish_as_current_source(self):
        fragments = self.root / 'editorial-preview/sparks.json'
        data = json.loads(fragments.read_text())
        quote = next(item for item in data['items'] if item['origin'] == 'quote')
        quote['body'] = 'An old quote that is not in the current manuscript'
        fragments.write_text(json.dumps(data))
        with self.assertRaisesRegex(ValueError, 'Quotation is absent from current chapter'):
            pages.build(self.output)
        self.assertFalse(self.output.exists())

    def test_modified_export_cannot_publish(self):
        (pages.EXPORT / 'content.json').write_text('{}')
        with self.assertRaisesRegex(ValueError, 'digest mismatch'):
            pages.build(self.output)
        self.assertFalse(self.output.exists())

    def test_missing_split_asset_cannot_leave_partial_package(self):
        (self.root / 'editorial-preview/reading-diagrams.js').unlink()
        with self.assertRaisesRegex(ValueError, 'regular file'):
            pages.build(self.output)
        self.assertFalse(self.output.exists())

if __name__ == '__main__':
    unittest.main()
