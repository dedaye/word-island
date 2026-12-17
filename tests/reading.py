"""Reading adventures: phone navigation, daily accounting, persistence and review."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for file, width in [('index.html',320),('dist/WordIsland-2.6.html',390)]:
        p=b.new_page(is_mobile=True,has_touch=True,viewport={'width':width,'height':740})
        p.set_default_timeout(4500)
        errors=[]
        p.on('pageerror',lambda e: errors.append(str(e)))
        def tap(label):
            scope=p.locator('dialog') if p.locator('dialog').is_visible() else p
            scope.get_by_role('button',name=label,exact=True).tap()
        def ready():
            p.wait_for_function("document.querySelector('#status').textContent.match(/保存到本机|已读取/)")
        def open_map():
            tap('阅读副本 · Part 6 / 7')
        def answer(index):
            tap('看问题')
            assert p.evaluate('d.scrollWidth <= d.clientWidth+1')
            p.locator('.readingChoices button').nth(index).tap()
            p.locator('.readingWhy').first.wait_for()
            assert p.locator('.readingWhy').count()==4
            assert p.locator('.evidence').count()>0
        p.goto(Path(file).resolve().as_uri())
        ready()
        start=p.evaluate('s.tickets')
        open_map()
        p.locator('dialog section button').first.tap()
        tap('向精灵求助')
        answer(2)
        tap('关闭')
        p.reload()
        ready()
        open_map()
        tap('继续副本')
        assert p.locator('.blank').inner_text().startswith('[2]')
        for j in [1,3,0]:
            answer(j)
            if j:tap('下一题')
        tap('副本小结')
        assert '3 / 4' in p.locator('dialog').inner_text()
        assert p.evaluate("s.tickets") == start+1
        p.get_by_role('button',name='自由复练').first.tap()
        answer(2)
        assert p.evaluate("s.tickets") == start+1
        tap('返回副本')
        tap('Part 7 阅读理解')
        p.locator('dialog section').nth(5).locator('button').last.tap()
        assert p.locator('.readingDocs article').count()==3
        tap('材料 3')
        assert p.evaluate("d.scrollTop>0")
        tap('鹿蜀 · 标线索')
        assert 'inspection' in p.locator('.evidence').inner_text()
        for k,choice in enumerate([2,1,3,1,0]):
            answer(choice)
            assert '答对了' in p.locator('dialog').inner_text()
            if k==3:assert p.locator('.evidence').count()==5
            if k<4:tap('下一题')
        assert p.evaluate("s.tickets") == start+3
        tap('关闭')
        p.evaluate("""async()=>{const row=s.study['G90-101'];row.last--;row.due--;save();await queue}""")
        p.locator('footer button').first.tap()
        tap('开始今日任务')
        assert p.locator('.blank').inner_text().startswith('[1]')
        answer(2)
        assert p.evaluate("s.study['G90-101'].step===1 && s.study['G90-101'].help")
        tap('关闭')
        p.evaluate("""async()=>{for(let i=36;i<96;i++)recordAnswer(i,lessons[i][4],false,day()-1);home();await queue}""")
        open_map()
        tap('Part 7 阅读理解')
        p.locator('dialog section').nth(4).locator('button').last.tap()
        tap('九尾狐 · 辨一项')
        assert p.locator('.readingChoices button:disabled').count()==1
        answer(1)
        saved=p.evaluate('lastSnapshot')
        tap('凤凰 · 证据回想')
        p.locator('summary').first.tap()
        assert p.evaluate('lastSnapshot')==saved
        assert not errors,errors
        p.close()
        print('PASS',file,'reading navigation, rewards, hints, review and resume',flush=True)
    b.close()
