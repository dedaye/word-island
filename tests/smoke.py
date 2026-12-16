"""Run with Python, Playwright and Chromium from the repository root."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json, tempfile, os

with sync_playwright() as driver, tempfile.TemporaryDirectory() as tmp:
    browser = driver.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    page = browser.new_context(viewport={'width':390,'height':840}).new_page()
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.set_default_timeout(3000)
    url = Path('index.html').resolve().as_uri()
    def click(name):
        page.get_by_text(name, exact=True).first.click()
    def saved():
        page.wait_for_function("document.querySelector('#status').textContent.includes('已保存') || document.querySelector('#status').textContent.includes('已读取')")
    def snapshot():
        page.wait_for_function("typeof lastSnapshot==='string' && lastSnapshot.length>0")
        return page.evaluate('JSON.parse(lastSnapshot)')
    page.goto(url)
    saved()
    original = snapshot()
    click('托业短练 · Part 5')
    click('向精灵求助')
    saved()
    page.reload()
    saved()
    click('托业短练 · Part 5')
    assert page.locator('#clue').inner_text().startswith('名词')
    for i,ans in enumerate(['approval','available','carefully','be checked','by','for']):
        click(ans)
        click('下一题' if i<5 else '查看小结')
    assert '5 / 6' in page.locator('dialog').inner_text()
    click('去农场')
    assert snapshot()['profile']['farm']['food']==8
    page.reload()
    saved()
    click('存档管理')
    with page.expect_download() as download:
        click('导出进度')
    path=Path(tmp)/'export.json'
    download.value.save_as(path)
    assert json.loads(path.read_text())==snapshot()
    page.on('dialog',lambda d:d.accept())
    path.write_text(json.dumps(original))
    with page.expect_file_chooser() as chooser:
        click('导入备份')
    chooser.value.set_files(str(path))
    page.wait_for_function("typeof s!=='undefined' && !Object.keys(s.study).length && lastSnapshot.length>0")
    click('存档管理')
    click('恢复上次导入前的进度')
    page.wait_for_function("typeof s!=='undefined' && Object.keys(s.study).length===6")
    for size in [4,8]:
        p=browser.new_page()
        legacy=dict(tickets=7,pets=[0],active=0,cards=[0,1,2,17],slots=[[17]]+[[]]*(size-1),hit=[0],wrong=[17],evo=[0],wins=2,xp=[0]*size)
        p.add_init_script("localStorage.isleV1=JSON.stringify("+json.dumps(legacy)+")")
        p.goto(url)
        p.wait_for_function("typeof lastSnapshot==='string' && lastSnapshot.length>0")
        assert p.evaluate('JSON.parse(lastSnapshot).profile.slots.fox[0]')=='protective'
        assert p.evaluate('JSON.parse(localStorage.isleV1)')==legacy
        p.close()
    other=page.context.new_page()
    other.goto(url)
    other.wait_for_function("typeof lastSnapshot==='string' && lastSnapshot.length>0")
    click('精灵农场')
    click('喂食 🍓 ×1')
    saved()
    other.evaluate('draw()')
    other.wait_for_selector('#problem')
    assert '其他标签页' in other.locator('#problem').inner_text()
    bad=browser.new_page()
    bad.add_init_script("localStorage.isleV1='bad'")
    bad.goto(url)
    bad.wait_for_selector('#problem')
    assert bad.evaluate('localStorage.isleV1')=='bad'
    assert not errors,errors
    browser.close()
    print('PASS: short practice, hint persistence, export, import, rollback, 4/8 migration, stale tab, invalid save')
