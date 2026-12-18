#!/usr/bin/env python3
"""Static checks for the built Beylon Technologies website (dist/)."""
import datetime as dt
import os
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'
SITE_CONFIG = ROOT / 'src' / 'data' / 'site-config.ts'
GH = os.environ.get('GITHUB_ACTIONS') == 'true'
errors, warnings = [], []


def fail(msg: str, file: str | None = None) -> None:
    errors.append(msg)
    print(f"::error{' file=' + file if file and GH else ''}::{msg}" if GH else f'ERROR    {msg}')


def warn(msg: str, file: str | None = None) -> None:
    warnings.append(msg)
    print(f"::warning{' file=' + file if file and GH else ''}::{msg}" if GH else f'WARNING  {msg}')


def ok(msg: str) -> None:
    print(f'ok       {msg}')


if not DIST.is_dir():
    fail('dist/ does not exist. Run "npm run build" first.')
    sys.exit(1)

REQUIRED = [
    'index.html',
    'robots.txt',
    'CNAME',
    '.nojekyll',
    'assets/favicon.svg',
    '.well-known/tdmrep.json',
    '.well-known/security.txt',
]
missing = [f for f in REQUIRED if not (DIST / f).is_file()]
for f in missing:
    fail(f'Missing required file in dist/: {f}')
if not missing:
    ok('required public files present in dist/')

cname = (DIST / 'CNAME').read_text().strip() if (DIST / 'CNAME').is_file() else ''
if cname != 'beylontech.com':
    fail(f'CNAME must contain "beylontech.com" (found "{cname}")', 'public/CNAME')
else:
    ok('CNAME is beylontech.com')

index_html = (DIST / 'index.html').read_text()


class Refs(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.refs: list[str] = []
        self.inline_scripts = 0
        self.csp: str | None = None
        self._in_script = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = {k: (v or '') for k, v in attrs}
        if tag == 'meta' and a.get('http-equiv', '').lower() == 'content-security-policy':
            self.csp = a.get('content', '')
        if tag == 'script':
            if a.get('src'):
                self.refs.append(a['src'])
            elif a.get('type', '').lower() not in ('application/ld+json', 'application/json'):
                self._in_script = True
        if tag == 'link' and a.get('href'):
            self.refs.append(a['href'])

    def handle_data(self, data: str) -> None:
        if self._in_script and data.strip():
            self.inline_scripts += 1

    def handle_endtag(self, tag: str) -> None:
        if tag == 'script':
            self._in_script = False


parser = Refs()
parser.feed(index_html)

if not parser.csp:
    fail('dist/index.html has no Content-Security-Policy meta tag', 'index.html')
else:
    csp = dict((d.strip().split(' ', 1) + [''])[:2] for d in parser.csp.split(';') if d.strip())
    if 'unsafe-inline' in csp.get('script-src', '') or 'unsafe-eval' in csp.get('script-src', ''):
        fail("CSP script-src must not allow 'unsafe-inline' or 'unsafe-eval'", 'index.html')
    for host in ('https://cloud.umami.is', 'https://sc.lfeeder.com'):
        if host not in csp.get('script-src', ''):
            fail(f'CSP script-src does not allow {host}', 'index.html')
    ok('Content-Security-Policy present and strict for scripts')

if parser.inline_scripts:
    fail(f'dist/index.html has {parser.inline_scripts} inline <script> block(s)', 'index.html')
else:
    ok('no inline scripts in dist/index.html')

for ref in parser.refs:
    if ref.startswith(('http://', 'https://', '//', 'data:')):
        continue
    rel = ref.lstrip('/').split('?')[0].split('#')[0]
    if not (DIST / rel).is_file():
        fail(f'dist/index.html references missing file: {ref}', 'index.html')
ok('all local asset references in dist/index.html exist')

if 'fonts.googleapis.com' in index_html:
    fail('dist/index.html references external Google Fonts; fonts must be self-hosted', 'index.html')
else:
    ok('fonts are self-hosted (no external font CDN)')

robots = (DIST / 'robots.txt').read_text() if (DIST / 'robots.txt').is_file() else ''
for bot in ('GPTBot', 'ClaudeBot', 'CCBot', 'Google-Extended', 'PerplexityBot'):
    if f'User-agent: {bot}' not in robots:
        fail(f'robots.txt no longer blocks {bot}', 'public/robots.txt')
if 'noai' not in index_html:
    fail('dist/index.html lost the "noai" robots meta tag', 'index.html')
ok('AI crawler policy in place')

sec = DIST / '.well-known/security.txt'
if sec.is_file():
    txt = sec.read_text()
    if not re.search(r'^Contact:\s*mailto:\S+@beylontech\.com\s*$', txt, re.M):
        fail('security.txt missing Contact: mailto:...@beylontech.com', 'public/.well-known/security.txt')
    m = re.search(r'^Expires:\s*(\S+)\s*$', txt, re.M)
    if not m:
        fail('security.txt missing Expires:', 'public/.well-known/security.txt')
    else:
        exp = dt.datetime.fromisoformat(m.group(1).replace('Z', '+00:00'))
        days = (exp - dt.datetime.now(dt.timezone.utc)).days
        if days < 0:
            fail(f'security.txt expired on {m.group(1)}', 'public/.well-known/security.txt')
        elif days < 30:
            warn(f'security.txt expires in {days} days', 'public/.well-known/security.txt')
        else:
            ok(f'security.txt valid for {days} more days')

if SITE_CONFIG.is_file():
    cfg = SITE_CONFIG.read_text()
    if re.search(r'web3formsKey:\s*"YOUR_', cfg):
        warn('Web3Forms key not set: inquiry form runs in preview mode.', 'src/data/site-config.ts')
    if '"[' in cfg:
        warn('SITE_CONFIG.legal still has placeholders: privacy notice shows Draft banner.', 'src/data/site-config.ts')

print(f'\n{len(errors)} error(s), {len(warnings)} warning(s)')
sys.exit(1 if errors else 0)
