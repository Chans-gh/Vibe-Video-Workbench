import json,threading,tempfile,shutil,sys
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2]
mode=sys.argv[1];assert mode in ('http','file','https')
evidence=ROOT/'dist/evidence';evidence.mkdir(parents=True,exist_ok=True)
reports=[]
with tempfile.TemporaryDirectory(prefix='T03 中文 空格 ') as tmp:
    server=None
    if mode!='https':
        target=Path(tmp)/'Vibe-Video-Workbench';shutil.copytree(ROOT/'dist/workbench',target)
        if mode=='http':
            server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=tmp));threading.Thread(target=server.serve_forever,daemon=True).start()
            url=f'http://127.0.0.1:{server.server_port}/Vibe-Video-Workbench/index.html'
        else:url=(target/'index.html').as_uri()
    else:url='https://chans-gh.github.io/Vibe-Video-Workbench/'
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch()
            for width,height in ((1280,800),(1440,900)):
                ctx=browser.new_context(viewport={'width':width,'height':height},offline=mode=='file');page=ctx.new_page();requests=[];errors=[]
                page.on('request',lambda r:requests.append(r.url));page.on('pageerror',lambda e:errors.append(str(e)))
                response=page.goto(url,wait_until='load');assert response is None or response.ok
                def open_unit(title):
                    page.get_by_role('button',name='⌕ 快速查阅').click();page.get_by_label('搜索知识').fill(title)
                    page.get_by_role('region',name='快速查阅').get_by_role('button',name=title,exact=False).click()
                    expect(page.get_by_test_id('engine-current')).to_be_visible()
                current=page.get_by_test_id('engine-current').locator('svg');base=page.get_by_test_id('engine-baseline').locator('svg')
                color=page.get_by_label('强调色',exact=True);scene=page.get_by_label('实验场景');size=page.get_by_label('标题字号');ratio=page.get_by_role('region',name='T04 专业实验').get_by_role('combobox',name='画幅比例')
                open_unit('色板角色');expect(current).to_have_attribute('data-accent','#b56d2e')
                page.get_by_role('button',name='显示只读基准').click();expect(base).to_have_attribute('data-accent','#b56d2e')
                color.fill('#cc2244');expect(current).to_have_attribute('data-accent','#cc2244');expect(base).to_have_attribute('data-accent','#b56d2e')
                expect(current.locator('[data-role="accent"]')).to_have_attribute('fill','#cc2244');expect(base.locator('[data-role="accent"]')).to_have_attribute('fill','#b56d2e')
                page.screenshot(path=str(evidence/f't03-{mode}-{width}-dual.png'),full_page=True)
                page.get_by_role('button',name='隐藏只读基准').click();expect(base).to_have_count(0);expect(current).to_have_attribute('data-accent','#cc2244')
                color.fill('#bb3355');expect(current.locator('[data-role="accent"]')).to_have_attribute('fill','#bb3355')
                page.get_by_role('button',name='显示只读基准').click();expect(base).to_have_attribute('data-accent','#b56d2e')
                page.get_by_role('button',name='隐藏只读基准').click()
                open_unit('排版参数与文字层级');expect(current).to_have_attribute('data-accent','#bb3355');size.fill('48');expect(current.locator('[data-role="title"]')).to_have_attribute('font-size','48')
                open_unit('时长、比例、像素');ratio.select_option('9:16');expect(current).to_have_attribute('data-ratio','9:16');assert float(current.get_attribute('width'))/float(current.get_attribute('height'))==0.5625
                open_unit('色板角色');scene.select_option('S02');expect(current).to_have_attribute('data-accent','#7657a5');color.fill('#3366aa')
                scene.select_option('S01');expect(current).to_have_attribute('data-accent','#bb3355')
                page.get_by_role('button',name='预览参数迁移').click();expect(page.get_by_test_id('transfer-diff')).to_contain_text('#3366aa');expect(page.get_by_test_id('transfer-diff')).to_contain_text('#bb3355')
                page.get_by_role('button',name='取消迁移').click();scene.select_option('S02');expect(current).to_have_attribute('data-accent','#3366aa')
                scene.select_option('S01');page.get_by_role('button',name='预览参数迁移').click();page.get_by_role('button',name='确认迁移').click()
                scene.select_option('S02');expect(current).to_have_attribute('data-accent','#bb3355');scene.select_option('S01')
                page.get_by_role('button',name='复位当前焦点').click();expect(current).to_have_attribute('data-accent','#b56d2e');expect(current).to_have_attribute('data-title-size','48');expect(current).to_have_attribute('data-ratio','9:16')
                page.get_by_role('button',name='复位整场景').click();expect(current).to_have_attribute('data-title-size','32');expect(current).to_have_attribute('data-ratio','16:9')
                color.fill('#993355');page.get_by_role('button',name='实操创作').click();page.get_by_label('任务名称').fill('T03 独立任务');page.get_by_role('button',name='建立任务').click();open_unit('色板角色');expect(current).to_have_attribute('data-accent','#b56d2e');color.fill('#114499')
                page.get_by_role('button',name='系统学习').click();expect(page.get_by_test_id('engine-current')).to_be_visible();expect(current).to_have_attribute('data-accent','#993355')
                page.get_by_role('button',name='实操创作').click();expect(page.get_by_test_id('engine-current')).to_be_visible();expect(current).to_have_attribute('data-accent','#114499');expect(page.get_by_test_id('task-name')).to_have_text('T03 独立任务')
                assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth');assert not errors,errors
                if mode=='file':assert not [u for u in requests if u.startswith(('http:','https:'))],requests
                else:assert not [u for u in requests if u.startswith(('http:','https:')) and urlsplit(u).netloc!=urlsplit(url).netloc],requests
                reports.append({'viewport':[width,height],'browser':browser.version,'url':page.url,'requests':requests,'pageErrors':errors,'status':'pass','checks':['two_instances_independent','dispose_one_does_not_affect_other','focus_retention','scene_retention','explicit_transfer_cancel_confirm','reset_focus_only','route_context_isolation']});ctx.close()
            browser.close()
    finally:
        if server:server.shutdown();server.server_close()
(evidence/f't03-{mode}-visual.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2))
print(f'PASS T03 {mode}: both viewports; actual SVG isolation, disposal, transfer and context retention')
