"""Touch flows with a seeded learner profile, including suspended hint sessions."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for file in ('index.html','dist/WordIsland-2.6.html'):
        page=browser.new_page(is_mobile=True,has_touch=True,viewport={'width':360,'height':800})
        page.set_default_timeout(3500)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        def tap(label):
            scope=page.locator('dialog') if page.locator('dialog').is_visible() else page
            scope.get_by_role('button',name=label,exact=True).tap()
        def ready():
            page.wait_for_function("document.querySelector('#status').textContent.match(/保存到本机|已读取/)")
        page.goto(Path(file).resolve().as_uri())
        ready()
        tap('题库进度')
        assert page.locator('progress').count()==5
        tap('关闭')
        tap('托业短练 · Part 5')
        assert page.locator('.aids').count()==0
        tap('关闭')
        page.evaluate("""async()=>{
            for(let i=36;i<96;i++)recordAnswer(i,lessons[i][4],false,day()-1)
            home()
            await queue
        }""")
        tap('托业短练 · Part 5')
        tap('鹿蜀 · 标线索')
        assert page.locator('mark').inner_text()=='final'
        ready()
        page.reload()
        ready()
        tap('托业短练 · Part 5')
        tap('approval')
        page.get_by_text('提示后作答',exact=False).wait_for()
        tap('下一题')
        tap('九尾狐 · 辨一项')
        tap('九尾狐 · 辨一项')
        assert page.locator('.grid button:disabled').count()==1
        tap('available')
        page.get_by_text('提示后作答',exact=False).wait_for()
        saved=page.evaluate('lastSnapshot')
        tap('凤凰 · 迁移练习')
        tap('available')
        assert '独立迁移成功' in page.locator('dialog').inner_text()
        assert page.evaluate('lastSnapshot')==saved
        tap('关闭')
        tap('山海图鉴 · 4/4')
        tap('复习清单')
        page.get_by_role('button',name='提前练习').first.tap()
        tap('approval')
        tap('关闭')
        assert page.evaluate('lastSnapshot')==saved
        page.evaluate("""async()=>{const row=s.study['G01-1'];row.last--;row.due--;save();await queue}""")
        tap('山海图鉴 · 4/4')
        tap('复习清单')
        tap('正式复习')
        tap('approval')
        page.get_by_text('2 天后复习',exact=False).wait_for()
        assert page.evaluate("s.study['G01-1'].step===1 && s.study['G01-1'].help")
        assert not errors,errors
        print('PASS',file,'guards, hints, early and due review, unscored transfer')
        page.close()
    browser.close()
