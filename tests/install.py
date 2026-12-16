"""Local PWA manifest checks plus simulated browser permission responses."""
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    p=b.new_page()
    p.set_default_timeout(7000)
    p.goto(url)
    p.get_by_text('✓ 离线资源已就绪').wait_for()
    session=p.context.new_cdp_session(p)
    manifest=session.send('Page.getAppManifest')
    assert not manifest['errors'],manifest['errors']
    issues=session.send('Page.getInstallabilityErrors')['installabilityErrors']
    print('Chromium installability',issues)
    assert not issues,issues
    p.evaluate("""() => {
      Object.defineProperty(navigator,'install',{configurable:true,value:undefined})
      const event = new Event('beforeinstallprompt',{cancelable:true})
      event.prompt=async()=>{}
      event.userChoice=Promise.resolve({outcome:'dismissed'})
      dispatchEvent(event)
    }""")
    p.locator('#installGame').click()
    assert '取消' in p.locator('#installHelp').inner_text()
    p.evaluate("""Object.defineProperty(navigator,'install',{value:async()=>({})})""")
    p.locator('#installGame').click()
    assert p.locator('#installGame').is_hidden()
    p.add_init_script("Object.defineProperty(navigator,'standalone',{value:true})")
    p.reload()
    assert p.locator('#installBar').is_hidden()
    print('PASS install choice, cancel, standalone')
    b.close()
server.shutdown()
