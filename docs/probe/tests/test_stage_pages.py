import contextlib
import io
import tempfile
import subprocess
import sys
import unittest
from pathlib import Path
import importlib.util

spec = importlib.util.spec_from_file_location('stage_pages', Path(__file__).resolve().parents[1] / 'scripts/stage_pages.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

class StagePagesTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.dist = Path(self.tmp.name) / 'dist'
        self.out = Path(self.tmp.name) / 'out'
        for f in module.REQUIRED:
            p = self.dist / f
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text('fixture only')

    def test_allowlisted_files_only(self):
        with contextlib.redirect_stdout(io.StringIO()):
            module.stage(self.dist, self.out)
        self.assertEqual({p.relative_to(self.out).as_posix() for p in self.out.rglob('*') if p.is_file()}, module.REQUIRED | {'.nojekyll'})

    def test_private_docs_rejected(self):
        (self.dist / 'ProjectOFF_context.md').write_text('private test')
        with self.assertRaises(AssertionError):
            module.stage(self.dist, self.out)
        self.assertFalse(self.out.exists())

    def test_private_docs_rejected_in_optimized_python(self):
        (self.dist / 'ProjectOFF_context.md').write_text('private synthetic fixture')
        script = Path(__file__).resolve().parents[1] / 'scripts/stage_pages.py'
        code = ("import runpy, sys; from pathlib import Path; "
                "stage = runpy.run_path(sys.argv[1])['stage']; "
                "stage(Path(sys.argv[2]), Path(sys.argv[3]))")
        result = subprocess.run([sys.executable, '-O', '-c', code,
                                 str(script), str(self.dist), str(self.out)],
                                capture_output=True, text=True)
        self.assertNotEqual(result.returncode, 0, result.stdout)
        self.assertFalse(self.out.exists())

    def test_symlink_rejected(self):
        (self.dist / 'leak').symlink_to(self.dist / 'index.html')
        with self.assertRaises(AssertionError):
            module.stage(self.dist, self.out)

    def test_missing_file_rejected(self):
        (self.dist / 'app.js').unlink()
        with self.assertRaises(AssertionError):
            module.stage(self.dist, self.out)

if __name__ == '__main__':
    unittest.main()
