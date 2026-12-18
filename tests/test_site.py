"""Browser tests for the Beylon Technologies React SPA (Playwright + pytest)."""
import pytest

VIEWPORTS = {
    'phone': (390, 844),
    'laptop': (1440, 900),
    '4k': (3840, 2010),
}


@pytest.mark.parametrize('name', VIEWPORTS)
def test_page_loads_cleanly(visit, local_url, name):
    w, h = VIEWPORTS[name]
    v = visit(local_url, w, h)
    assert v.page.locator('h1').is_visible(), 'hero heading is not visible'
    assert v.page.evaluate('window.scrollY') == 0, 'page did not load at top'
    overflow = v.page.evaluate('document.documentElement.scrollWidth - window.innerWidth')
    assert overflow <= 0, f'page is {overflow}px wider than the screen'
    assert not v.csp, f'CSP violation(s): {v.csp}'
    assert not v.errors, f'errors on load: {v.errors}'
    v.shot(f'{name}-hero')
    if name == 'laptop':
        v.shot('laptop-full', full_page=True)


def test_modular_section_and_operating_range(visit, local_url):
    v = visit(local_url)
    assert v.page.locator('#modular').count() == 1, 'modular section is missing'
    assert 'Formaldehyde' in v.page.locator('#modular').inner_text()
    assert '+20 °C to +50 °C' in v.page.locator('#top').inner_text()
    hero = v.page.locator('#top').inner_text()
    assert 'Very unhealthy' in hero or 'Good' in hero, 'hero air readings missing'


def test_layout_scales_on_large_screens(visit, local_url):
    laptop = visit(local_url, 1440, 900).page.evaluate(
        'parseFloat(getComputedStyle(document.documentElement).fontSize)'
    )
    big = visit(local_url, 3840, 2010).page.evaluate(
        'parseFloat(getComputedStyle(document.documentElement).fontSize)'
    )
    assert laptop == 16, f'laptop root font expected 16px, got {laptop}px'
    assert big >= 24, f'4K root font should scale >=24px, got {big}px'


def test_in_page_links_keep_the_address_clean(visit, local_url):
    v = visit(local_url)
    v.page.click('.nav-links a[href="#hardware"]')
    v.page.wait_for_timeout(700)
    assert '#' not in v.page.url, f'address shows a fragment: {v.page.url}'
    assert v.page.evaluate('window.scrollY') > 0, 'link did not scroll'


def test_ai_crawlers_get_the_minimal_page(visit, local_url):
    v = visit(
        local_url,
        user_agent='Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)',
    )
    assert v.page.locator('.shell').count() == 1, 'crawler did not receive minimal shell'
    assert v.page.locator('h1').count() == 0, 'crawler can see full page content'


def test_request_form_validates_and_completes(visit, local_url):
    v = visit(local_url)
    v.page.click('#top [data-inquiry="datasheet"]')
    v.page.wait_for_selector('#inq-form', state='visible', timeout=3000)
    v.page.wait_for_timeout(200)
    assert v.page.locator('#inq').evaluate('el => getComputedStyle(el).opacity') == '1'
    v.shot('inquiry-open')

    v.page.click('#inq-send')
    assert v.page.locator('#err-name').inner_text().strip(), 'empty form was not rejected'

    v.page.get_by_text('Smart city & ambient').click()
    v.page.fill('#f-name', 'Test Engineer')
    v.page.fill('#f-email', 'test@beylontech.com')
    v.page.fill('#f-org', 'Bengaluru Environmental Lab')
    v.page.click('#inq-send')
    v.page.wait_for_selector('#inq-done', state='visible', timeout=5000)
    v.shot('form-done')
    assert not v.csp, f'CSP violations: {v.csp}'
    assert not v.errors, f'errors: {v.errors}'


def test_consent_flow_and_privacy_notice(visit, live_url):
    v = visit(live_url)
    assert v.page.locator('#cc').is_visible(), 'consent banner is not shown'
    assert v.trackers == [], f'loaded before consent: {v.tracker_names()}'
    v.shot('consent-banner')

    v.page.click('[data-cc="reject"]')
    v.page.wait_for_timeout(400)
    assert not v.page.locator('#cc').is_visible(), 'banner remained visible after Reject'
    v.page.reload()
    v.page.wait_for_timeout(400)
    assert not v.page.locator('#cc').is_visible(), 'banner came back after Reject'

    v.page.click('footer [data-privacy="notice"]')
    v.page.wait_for_selector('#privacy', state='visible', timeout=3000)
    v.page.wait_for_timeout(250)
    assert v.page.locator('#privacy').evaluate('el => getComputedStyle(el).opacity') == '1'
    assert 'Privacy notice' in v.page.locator('#pn-h').inner_text()
    v.shot('privacy-notice')


def test_global_privacy_control_counts_as_reject(visit, live_url):
    v = visit(live_url, gpc=True)
    v.page.wait_for_timeout(400)
    assert not v.page.locator('#cc').is_visible(), 'banner shown despite GPC'
    assert v.trackers == [], f'loaded despite GPC: {v.trackers}'


def test_contact_addresses_are_published_and_copyable(visit, live_url):
    v = visit(live_url)
    v.page.click('[data-cc="reject"]')
    for sel in (
        '#contact a[href="mailto:sales@beylontech.com"]',
        'footer a[href="mailto:sales@beylontech.com"]',
        'footer a[href="mailto:support@beylontech.com"]',
    ):
        assert v.page.locator(sel).count() == 1, f'missing: {sel}'

    copyable = v.page.evaluate(
        "getComputedStyle(document.querySelector('footer a[href^=\"mailto:\"]')).userSelect"
    )
    assert copyable in ('text', 'auto'), f'email not selectable (user-select: {copyable})'

    v.page.click('footer [data-privacy="notice"]')
    v.page.wait_for_selector('#privacy', state='visible', timeout=3000)
    assert 'privacy@beylontech.com' in v.page.locator('#privacy').inner_text()


def test_security_txt_is_served(visit, local_url):
    v = visit(local_url)
    r = v.page.request.get(local_url + '.well-known/security.txt')
    assert r.ok, f'security.txt not served (HTTP {r.status})'
    assert 'Contact: mailto:security@beylontech.com' in r.text()
