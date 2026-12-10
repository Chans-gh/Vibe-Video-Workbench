"""Stage a strict allowlist of the T00 technical probe, never repository docs."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
OUT = ROOT / 'pages-preview'
REQUIRED = {
    'index.html', 'style.css', 'app.js', 'assets/fixture.mp4',
    'assets/LICENSE-source.txt', 'assets/LICENSE-react.txt',
    'assets/LICENSE-react-dom.txt', 'assets/LICENSE-scheduler.txt',
}
OPTIONAL = {'app.js.LEGAL.txt'}

def stage(dist: Path, out: Path) -> None:
    if not dist.is_dir() or dist.is_symlink():
        raise AssertionError('build required')
    entries = list(dist.rglob('*'))
    if any(p.is_symlink() for p in entries):
        raise AssertionError('symlink not allowed')
    files = {p.relative_to(dist).as_posix() for p in entries if p.is_file()}
    # Publication checks must remain active under python -O / PYTHONOPTIMIZE.
    if not REQUIRED <= files <= REQUIRED | OPTIONAL:
        raise AssertionError(f'unexpected/missing assets: {files}')
    if out.exists():
        shutil.rmtree(out)
    for name in sorted(files):
        target = out / name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(dist / name, target)
    (out / '.nojekyll').touch()
    print('Staged allowlisted technical probe only:', sorted(files))

if __name__ == '__main__':
    stage(DIST, OUT)
