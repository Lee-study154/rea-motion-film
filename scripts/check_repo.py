"""Check portable assets, relative links and publication hygiene without a browser."""
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def main():
    failures = []
    checked = 0
    secret = re.compile(r'\b(?:sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9_]{20,})'
                        r'|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----')
    suffixes = {'.md', '.html', '.css', '.js', '.json', '.py', '.txt', '.yml'}
    for path in sorted(ROOT.rglob('*')):
        if not path.is_file() or '.git' in path.parts:
            continue
        checked += 1
        if path.name == '.env' or path.name.startswith('.env.') or path.suffix in {'.pem', '.key'}:
            failures.append(f'Forbidden file: {path.relative_to(ROOT)}')
        if path.suffix not in suffixes:
            continue
        text = path.read_text()
        if secret.search(text):
            failures.append(f'Credential pattern: {path.relative_to(ROOT)}')
        private_roots = ['/' + 'Users/', '/' + 'home/']
        if any(root in text for root in private_roots):
            failures.append(f'Private machine path: {path.relative_to(ROOT)}')
        references = []
        if path.suffix == '.md':
            references += re.findall(r'\]\(([^\s)]+)\)', text)
        if path.suffix in {'.md', '.html'}:
            references += re.findall(r'(?:src|href)=[\'"]([^\'"]+)[\'"]', text)
        if path.suffix == '.css':
            references += re.findall(r'url\([\'"]?([^\s)\'"]+)', text)
        if path.suffix == '.js':
            references += re.findall(r'new URL\([\'"]([^\'"]+)[\'"]', text)
        for ref in references:
            if ref.startswith(('http:', 'https:', '#', 'data:')):
                continue
            target = (path.parent / ref.split('#')[0].split('?')[0]).resolve()
            if not target.exists():
                failures.append(f'Missing target: {path.relative_to(ROOT)} -> {ref}')
    for item in json.loads((ROOT / 'docs/screenshot-manifest.json').read_text()):
        if hashlib.sha256((ROOT / item['file']).read_bytes()).hexdigest() != item['sha256']:
            failures.append(f'Screenshot hash mismatch: {item["file"]}')
    for name in ['vendor/onetake/LICENSE', 'assets/fonts/Inter-OFL.txt',
                 'assets/fonts/IBMPlexMono-OFL.txt', 'NOTICE.md']:
        if not (ROOT / name).is_file():
            failures.append(f'Missing notice: {name}')
    print(json.dumps({'status': 'FAIL' if failures else 'PASS',
                      'filesChecked': checked, 'failures': failures}, indent=2))
    if failures:
        raise SystemExit(1)


if __name__ == '__main__':
    main()
