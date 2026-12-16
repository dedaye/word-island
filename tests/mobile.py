"""Run from the repo root. Chromium touch emulation, not a device test."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
import os
from playwright.sync_api import sync_playwright
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for w,h,android in [(320,640,11),(360,800,11),(412,915,14),(800,360,13)]:
        c=b.new_context(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True,
          user_agent=f'Mozilla/5.0 (Linux; Android {android}; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36')
        p=c.new_page()
        p.set_default_timeout(4000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        def fit():
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth && (!d.open || d.scrollWidth<=d.clientWidth+1)'),(w,p.locator('body').inner_text()[:200])
        def tap(label):
            (p.locator('dialog') if p.locator('dialog').is_visible() else p).get_by_role('button',name=label,exact=True).tap()
            fit()
        def ready():
            p.wait_for_function("document.querySelector('#status').textContent.match(/保存到本机|已读取/)")
        p.goto(url)
        ready()
        p.wait_for_function('navigator.serviceWorker.controller!==null')
        fit()
        tap('精灵图鉴')
        tap('招聘入职 · 0/3')
        assert '召唤后解锁' in p.locator('dialog').inner_text()
        tap('精灵图鉴')
        tap('销售增长 · 0/3')
        initial=p.evaluate('s.tickets')
        for j,(kind,answer) in enumerate(zip(['职场词汇','语法','固定搭配'],['revenue','growth','account'])):
            tap('挑战'+kind)
            tap(answer)
            tap('销售增长 · '+str(j+1)+'/3')
        assert p.evaluate('s.xp[0]===3 && courseStars(0)===3 && plan().done===3')
        assert p.evaluate('s.tickets')==initial+1
        p.get_by_role('button',name='自由复练').first.tap()
        tap('revenue')
        tap('关闭')
        assert p.evaluate('s.xp[0]===3') and p.evaluate('s.tickets')==initial+1
        tap('召唤')
        tap('✦ 召唤一次 · 1 券')
        p.locator('dialog button').filter(has_text='0/3').tap()
        tap('挑战职场词汇')
        tap('向精灵求助')
        p.locator('dialog .grid button').first.tap()
        p.get_by_text('提示后作答',exact=False).wait_for()
        assert p.evaluate("plan(day()+1).due.length===1")
        tap('关闭')
        tap('精灵农场')
        tap('冒险地图')
        ready()
        c.set_offline(True)
        p.reload()
        ready()
        tap('销售增长 · 3/3')
        assert p.evaluate("document.querySelector('.tutor img').naturalWidth>0")
        assert not errors,errors
        print('PASS',w,h,android,flush=True)
        c.close()
    b.close()
server.shutdown()
