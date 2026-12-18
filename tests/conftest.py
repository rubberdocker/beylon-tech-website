"""Shared setup for Beylon Technologies browser tests (serves built dist/)."""
import functools
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

import pytest
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'
SHOTS = ROOT / 'test-results'
LIVE_HOST = 'beylontech.com'
UA = (
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 '
    '(KHTML, like Gecko) Chrome/130.0 Safari/537.36'
)
TRACKER_HOSTS = ('cloud.umami.is', 'sc.lfeeder.com')


class _QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@pytest.fixture(scope='session')
def port():
    assert DIST.is_dir(), 'dist/ not built; run npm run build first'
    server = ThreadingHTTPServer(
        ('127.0.0.1', 0),
        functools.partial(_QuietHandler, directory=str(DIST)),
    )
    threading.Thread(target=server.serve_forever, daemon=True).start()
    yield server.server_address[1]
    server.shutdown()


@pytest.fixture(scope='session')
def local_url(port):
    return f'http://127.0.0.1:{port}/'


@pytest.fixture(scope='session')
def live_url(port):
    return f'http://{LIVE_HOST}:{port}/'


@pytest.fixture(scope='session')
def browser():
    SHOTS.mkdir(exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path=os.environ.get('CHROME_PATH') or None,
            args=[
                f'--host-resolver-rules=MAP {LIVE_HOST} 127.0.0.1, MAP www.{LIVE_HOST} 127.0.0.1',
                '--disable-features=HttpsUpgrades',
            ],
        )
        yield b
        b.close()


class Visit:
    def __init__(self, browser, width: int, height: int, user_agent: str, gpc: bool):
        self.trackers: list[str] = []
        self.errors: list[str] = []
        self.csp: list[str] = []
        self.context = browser.new_context(
            viewport={'width': width, 'height': height},
            user_agent=user_agent,
        )
        init = "Object.defineProperty(navigator,'webdriver',{get:()=>false});"
        if gpc:
            init += "Object.defineProperty(navigator,'globalPrivacyControl',{get:()=>true});"
        self.context.add_init_script(init)
        self.context.route('**/*', self._route)
        self.page = self.context.new_page()
        self.page.on('pageerror', lambda e: self.errors.append(f'page error: {e}'))
        self.page.on('console', self._console)

    def _route(self, route):
        req = route.request
        host = urlparse(req.url).hostname or ''
        if host in ('127.0.0.1', LIVE_HOST, 'www.' + LIVE_HOST):
            return route.continue_()
        if host in TRACKER_HOSTS:
            self.trackers.append(req.url)
            body = (
                "document.cookie='_lfa=LF1.1.test; path=/; max-age=31536000';"
                if host == 'sc.lfeeder.com'
                else ''
            )
            return route.fulfill(
                status=200,
                content_type='application/javascript',
                body=body,
            )
        if host == 'api.web3forms.com':
            return route.fulfill(
                status=200,
                content_type='application/json',
                body='{"success": true}',
            )
        return route.abort()

    def _console(self, msg):
        text = msg.text
        if 'Content Security Policy' in text:
            self.csp.append(text)
        elif msg.type == 'error' and 'Failed to load resource' not in text:
            self.errors.append(f'console: {text}')

    def goto(self, url: str):
        self.page.goto(url, wait_until='load')
        self.page.wait_for_timeout(600)
        return self

    def shot(self, name: str, full_page: bool = False):
        self.page.screenshot(path=str(SHOTS / f'{name}.png'), full_page=full_page)

    def close(self):
        self.context.close()


@pytest.fixture
def visit(browser):
    opened: list[Visit] = []

    def _open(url: str, width: int = 1440, height: int = 900, user_agent: str = UA, gpc: bool = False):
        v = Visit(browser, width, height, user_agent, gpc).goto(url)
        opened.append(v)
        return v

    yield _open
    for v in opened:
        v.close()
