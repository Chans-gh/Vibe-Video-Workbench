import importlib.util
from pathlib import Path
import tempfile
import unittest
spec=importlib.util.spec_from_file_location('stage_workbench',Path(__file__).resolve().parents[1]/'scripts/stage-workbench.py')
mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
class TestStage(unittest.TestCase):
    def test_valid_and_reject_extras_missing_symlink(self):
        with tempfile.TemporaryDirectory() as d:
            source=Path(d)/'source';dest=Path(d)/'dest'
            for name in mod.REQUIRED:
                p=source/name;p.parent.mkdir(parents=True,exist_ok=True);p.write_text('fixture')
            mod.stage(source,dest)
            self.assertEqual({p.relative_to(dest).as_posix() for p in dest.rglob('*') if p.is_file()},mod.REQUIRED|{'.nojekyll'})
            extra=source/'ProjectOFF_context.md';extra.write_text('test only')
            with self.assertRaises(ValueError):mod.stage(source,dest)
            extra.unlink();extra.symlink_to(source/'index.html')
            with self.assertRaises(ValueError):mod.stage(source,dest)
            extra.unlink();(source/'index.html').unlink()
            with self.assertRaises(ValueError):mod.stage(source,dest)
if __name__=='__main__':unittest.main()
