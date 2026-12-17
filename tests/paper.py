"""Touch regression for grouped reading and the timed form."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for file in ['index.html','dist/WordIsland-2.6.html']:
        p=b.new_page(is_mobile=True,has_touch=True,viewport={'width':320,'height':680})
        p.set_default_timeout(4000)
        errors=[]
        p.on('pageerror',lambda e: errors.append(str(e)))
        def tap(label):
            p.get_by_role('button',name=label,exact=True).first.tap()
        def ready():
            p.wait_for_function("document.querySelector('#status').textContent.match(/保存到本机|已读取/)")
        p.goto(Path(file).resolve().as_uri())
        ready()
        start=p.evaluate('s.tickets')
        tap('阅读副本 · Part 6 / 7')
        tap('Part 7 阅读理解')
        p.locator('.chapterCard button').first.tap()
        options=p.locator('.paperOpts')
        assert options.count()>=2
        for i in [0,1]:
            options.first.locator('button').nth(i).tap()
        tap('提交整组')
        p.evaluate('queue')
        p.reload()
        ready()
        p.evaluate('openSet(4)')
        assert options.first.locator('button').nth(1).get_attribute('aria-pressed')=='true'
        for i in range(1,options.count()):
            options.nth(i).locator('button').first.tap()
        tap('提交整组')
        assert '答卷解析' in p.locator('dialog').inner_text()
        assert p.evaluate('s.tickets')==start+1
        p.evaluate('finishPaper(4);home()')
        before=p.evaluate('s.study')
        tap('阅读模考 · 75 分钟')
        tap('开始计时')
        assert p.evaluate('new Set(harborForm.flatMap(x=>x.indices)).size')==100
        options.first.locator('button').nth(1).tap()
        tap('下一页')
        p.evaluate('queue')
        p.reload()
        ready()
        tap('阅读模考 · 75 分钟')
        tap('继续模考')
        assert p.evaluate('s.papers[-1].page===1 && s.papers[-1].answers[0]===1')
        for i in range(25):
            p.locator('dialog select').select_option(str(i))
            assert p.evaluate('d.scrollWidth<=d.clientWidth+1'),i
        p.evaluate('s.papers[-1].start-=4500001')
        p.get_by_text('答对 1 / 100',exact=True).wait_for()
        assert p.evaluate('s.study')==before
        assert p.evaluate('s.tickets')==start+1
        assert not errors,errors
        print('PASS',file,flush=True)
        p.close()
    b.close()
