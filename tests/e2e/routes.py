import json,threading,tempfile,shutil,sys
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2]
MODE=sys.argv[1] if len(sys.argv)>1 else 'http'
assert MODE in ('http','file','https')
evidence=ROOT/'dist/evidence';evidence.mkdir(parents=True,exist_ok=True)
report=[]
with tempfile.TemporaryDirectory(prefix='T02 中文 空格 ') as tmp:
    target=Path(tmp)/'Vibe-Video-Workbench'
    server=None
    if MODE!='https':
        shutil.copytree(ROOT/'dist/workbench',target)
        if MODE=='http':
            server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=tmp))
            threading.Thread(target=server.serve_forever,daemon=True).start()
            url=f'http://127.0.0.1:{server.server_port}/Vibe-Video-Workbench/index.html'
        else:url=(target/'index.html').as_uri()
    else:url='https://chans-gh.github.io/Vibe-Video-Workbench/'
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch(headless=True)
            for width,height in ((1280,800),(1440,900)):
                ctx=browser.new_context(viewport={'width':width,'height':height},offline=MODE=='file')
                page=ctx.new_page();requests=[];errors=[]
                page.on('request',lambda req:requests.append(req.url));page.on('pageerror',lambda e:errors.append(str(e)))
                response=page.goto(url,wait_until='load');assert response is None or response.ok, f'HTTP response {response.status if response else None}'
                expect(page.get_by_role('heading',name='探索视频的专业表达')).to_be_visible()
                expect(page.get_by_role('button',name='系统学习')).to_have_attribute('aria-pressed','true')
                expect(page.get_by_test_id('task-name')).to_have_count(0)
                page.screenshot(path=str(evidence/f'{MODE}-{width}-overview.png'),full_page=True)
                page.get_by_role('main').get_by_role('button',name='U06-05 色板角色',exact=False).click()
                view=page.get_by_test_id('teaching-view');expect(view).to_have_attribute('data-unit-id','U06-05')
                expect(page.get_by_test_id('experiment-status')).to_have_text('完整非媒体实验')
                expect(page.get_by_role('heading',name='重要限制')).to_be_visible()
                page.get_by_text('深入理解与专业表达示例',exact=True).click()
                expect(page.get_by_text('示例仅供理解，不会自动写入任务。')).to_be_visible()
                page.get_by_role('button',name='收起目录').click()
                expect(page.get_by_role('button',name='展开目录')).to_be_visible()
                expect(view).to_have_attribute('data-unit-id','U06-05')
                page.get_by_role('button',name='展开目录').click()
                expect(page.get_by_role('navigation',name='知识目录').get_by_role('button',name='整体风格与参考 待建')).to_be_disabled()
                page.get_by_role('button',name='⌕ 快速查阅').click()
                page.get_by_label('搜索知识').fill('U06-05')
                page.get_by_role('region',name='快速查阅').get_by_role('button',name='色板角色',exact=False).click()
                expect(view).to_have_attribute('data-unit-id','U06-05')
                page.screenshot(path=str(evidence/f'{MODE}-{width}-lesson.png'),full_page=True)
                page.get_by_role('button',name='实操创作').click()
                expect(page.get_by_role('heading',name='从一个真实创作任务开始')).to_be_visible()
                page.get_by_label('任务名称').fill('季度经营汇报（测试）')
                page.get_by_role('button',name='建立任务').click()
                expect(page.get_by_test_id('task-name')).to_have_text('季度经营汇报（测试）')
                page.get_by_role('main').get_by_role('button',name='U06-07 排版参数与文字层级',exact=False).click()
                expect(view).to_have_attribute('data-unit-id','U06-07')
                expect(page.get_by_test_id('task-name')).to_have_text('季度经营汇报（测试）')
                page.get_by_role('button',name='查看 Brief').click()
                expect(page.get_by_role('complementary',name='Brief 辅助区')).to_be_visible()
                assert len(page.locator('.experiment-layout').evaluate('el=>getComputedStyle(el).gridTemplateColumns').split())==1
                page.get_by_role('button',name='收起参数区').click()
                expect(page.get_by_test_id('engine-current')).to_be_visible()
                expect(page.get_by_role('combobox',name='文字角色')).to_be_hidden()
                page.get_by_role('button',name='展开参数区').click()
                expect(page.get_by_role('combobox',name='文字角色')).to_be_visible()
                assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
                page.screenshot(path=str(evidence/f'{MODE}-{width}-task.png'),full_page=True)
                page.get_by_role('button',name='系统学习').click()
                expect(view).to_have_attribute('data-unit-id','U06-05')
                expect(page.get_by_test_id('task-name')).to_have_count(0)
                page.get_by_role('button',name='实操创作').click()
                expect(view).to_have_attribute('data-unit-id','U06-07')
                expect(page.get_by_test_id('task-name')).to_have_text('季度经营汇报（测试）')
                page.get_by_role('button',name='返回任务').click()
                expect(page.get_by_role('heading',name='季度经营汇报（测试）')).to_be_visible()
                page.get_by_role('button',name='继续任务内查阅').click()
                expect(view).to_have_attribute('data-unit-id','U06-07')
                expect(page.get_by_test_id('view-heading')).to_be_focused()
                page.get_by_role('button',name='⌕ 快速查阅').focus()
                page.keyboard.press('Tab')
                expect(page.get_by_role('button',name='收起目录')).to_be_focused()
                assert page.evaluate("document.activeElement.matches(':focus-visible')")
                page.keyboard.press('Enter')
                expect(page.get_by_role('button',name='展开目录')).to_be_visible()
                assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
                assert not errors,errors
                if MODE=='file':assert not [u for u in requests if u.startswith(('http:','https:'))],requests
                else:assert not [u for u in requests if u.startswith(('http:','https:')) and urlsplit(u).netloc!=urlsplit(url).netloc],requests
                report.append({'viewport':[width,height],'url':page.url,'browser':browser.version,'requests':requests,'pageErrors':errors,'status':'pass'})
                ctx.close()
            browser.close()
    finally:
        if server:server.shutdown();server.server_close()
(evidence/f'{MODE}-routes.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(f'PASS T02 {MODE}: both viewports, route/context/search/keyboard/availability/network')
