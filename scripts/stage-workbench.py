from pathlib import Path
import shutil
REQUIRED={'index.html','app.js','style.css','assets/LICENSE-source.txt','assets/LICENSE-react.txt','assets/LICENSE-react-dom.txt','assets/LICENSE-scheduler.txt'}
OPTIONAL={'app.js.LEGAL.txt'}
def stage(src:Path,dst:Path):
    if not src.is_dir() or src.is_symlink(): raise ValueError('invalid build directory')
    entries=list(src.rglob('*'))
    if any(p.is_symlink() for p in entries): raise ValueError('symlink not allowed')
    actual={p.relative_to(src).as_posix() for p in entries if p.is_file()}
    if not REQUIRED<=actual<=REQUIRED|OPTIONAL: raise ValueError(f'unexpected/missing files: {actual}')
    if dst.exists(): shutil.rmtree(dst)
    for name in sorted(actual):
        dest=dst/name
        dest.parent.mkdir(parents=True,exist_ok=True)
        shutil.copyfile(src/name,dest)
    (dst/'.nojekyll').touch()
    print('Staged reviewed workbench files:',sorted(actual))
if __name__=='__main__': stage(Path('dist/workbench'),Path('dist/pages'))
