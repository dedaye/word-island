"""Check the project and standalone build with the same touch flow."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for file in ['index.html','dist/WordIsland-2.4.html']:
        page = browser.new_page(is_mobile=True, has_touch=True, viewport={'width':360,'height':800})
        page.set_default_timeout(3500)
        errors = []
        page.on('pageerror',lambda error: errors.append(str(error)))
        page.goto(Path(file).resolve().as_uri())
        def tap(label):
            target = page.locator('dialog') if page.locator('dialog').is_visible() else page
            target.get_by_role('button', name=label, exact=True).tap()
        tap('职场词库 · 500')
        tap('销售增长 · 0/33')
        tap('开始场景练习')
        for answer in ('revenue','profit','discount'):
            tap(answer)
            if answer!='discount':
                tap('下一题')
        page.get_by_text('新结缘 鹿蜀',exact=False).wait_for()
        tap('关闭')
        page.reload()
        tap('山海图鉴 · 1/4')
        assert page.locator('.spirit:not(.mist)').count()==1
        assert page.locator('.spirit.mist').count()==3
        assert page.evaluate("""async()=>{const image=new Image();image.src=getComputedStyle(document.querySelector('.spirit')).backgroundImage.slice(5,-2);await image.decode();return image.naturalWidth>0}""")
        tap('关闭')
        tap('精灵农场')
        tap('鹿蜀 · 行旅随行')
        assert not errors,errors
        page.close()
        print('PASS', file)
    browser.close()
