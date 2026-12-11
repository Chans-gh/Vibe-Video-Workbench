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
with tempfile.TemporaryDirectory(prefix='T05 中文 空格 ') as tmp:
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
                output=page.get_by_test_id('brief-output')
                composer=page.get_by_role('region',name='专业选择采纳')
                def draft():
                    return page.get_by_role('article',name='待确认草稿')
                def freeze():
                    composer.get_by_role('button',name='采纳专业选择',exact=True).click()
                    composer.get_by_role('button',name='冻结选择并生成表达').click()
                open_unit('色板角色');expect(output).to_have_count(0)
                freeze();expect(composer.get_by_label('待采纳描述')).to_have_value('强调色采用 #b56d2e。')
                expect(composer.get_by_role('button',name='为任务创建草稿')).to_be_disabled()
                composer.get_by_label('目标任务').select_option('new')
                composer.get_by_label('新任务名称').fill('季度汇报 T05')
                composer.get_by_role('button',name='为任务创建草稿').click()
                expect(page.get_by_test_id('task-name')).to_have_count(0)
                page.get_by_role('button',name='实操创作').click()
                expect(page.get_by_test_id('task-name')).to_have_text('季度汇报 T05')
                page.get_by_role('textbox',name='基础需求',exact=True).fill('基础需求：向管理层汇报季度经营')
                assert '基础需求：向管理层汇报季度经营' in output.input_value() and '#b56d2e' not in output.input_value()
                with page.expect_download() as dl:page.get_by_role('button',name='下载 Markdown').click()
                base=dl.value.path().read_text(encoding='utf8');assert base==output.input_value()
                (evidence/f't05-{mode}-{width}-base.md').write_text(base,encoding='utf8')
                expect(draft()).to_have_count(1)
                expect(draft().get_by_role('textbox',name='描述',exact=True)).to_have_value('强调色采用 #b56d2e。')
                draft().get_by_role('button',name='确认新增要求').click()
                assert '#b56d2e' in output.input_value()
                open_unit('色板角色')
                page.get_by_label('强调色',exact=True).fill('#cc2244')
                page.get_by_role('button',name='查看 Brief').click()
                assert '#b56d2e' in output.input_value() and '#cc2244' not in output.input_value()
                freeze();composer.get_by_role('button',name='添加其他专业焦点').click()
                composer.get_by_role('checkbox',name='画幅比例',exact=False).check()
                composer.get_by_role('button',name='冻结选择并生成表达').click()
                expect(composer.get_by_label('待采纳描述')).to_have_value('强调色采用 #cc2244；画幅比例采用 16:9。')
                composer.get_by_role('button',name='为任务创建草稿').click()
                expect(draft().get_by_role('textbox',name='描述',exact=True)).to_have_value('强调色采用 #cc2244；画幅比例采用 16:9。')
                page.get_by_label('强调色',exact=True).fill('#abcdef')
                expect(draft().get_by_role('textbox',name='描述',exact=True)).to_have_value('强调色采用 #cc2244；画幅比例采用 16:9。')
                draft().get_by_role('textbox',name='描述',exact=True).fill('必须以红色突出核心指标，画幅 16:9')
                draft().get_by_label('作用范围').select_option('local')
                expect(draft().get_by_role('button',name='确认新增要求')).to_be_disabled()
                draft().get_by_label('局部范围').fill('开场')
                draft().get_by_text('参考物（可选）',exact=True).click()
                draft().get_by_label('参考类型').select_option('url')
                draft().get_by_label('参考内容').fill('https://example.com/reference')
                draft().get_by_role('button',name='添加参考').click()
                draft().get_by_label('参考类型').select_option('file')
                draft().get_by_label('参考内容').fill('样片.mp4：仅供参考')
                draft().get_by_role('button',name='添加参考').click()
                page.get_by_role('button',name='收起 Brief').click()
                expect(output).to_have_count(0)
                page.get_by_role('button',name='查看 Brief').click()
                expect(draft().get_by_role('textbox',name='描述',exact=True)).to_have_value('必须以红色突出核心指标，画幅 16:9')
                assert '必须以红色' not in output.input_value()
                page.screenshot(path=str(evidence/f't05-{mode}-{width}-draft.png'),full_page=True)
                draft().get_by_role('button',name='确认新增要求').click()
                assert all(x in output.input_value() for x in ['#b56d2e','必须以红色','开场','https://example.com/reference','样片.mp4'])
                page.get_by_role('button',name='返回任务').click()
                # Free descriptions and explicit requirement editing/deletion.
                page.get_by_role('button',name='新增自由描述').click()
                draft().get_by_role('textbox',name='描述',exact=True).fill('尽量保持自然')
                draft().get_by_role('button',name='确认新增要求').click()
                req=page.get_by_role('article',name='已确认要求')
                expect(req).to_have_count(3)
                req.nth(2).get_by_role('button',name='编辑要求').click()
                req.nth(2).get_by_role('textbox',name='描述',exact=True).fill('保持自然，不添加虚构数据')
                req.nth(2).get_by_role('button',name='保存要求编辑').click()
                assert '保持自然，不添加虚构数据' in output.input_value()
                req.nth(2).get_by_role('button',name='删除要求').click()
                req.nth(2).get_by_role('button',name='确认删除要求').click()
                expect(req).to_have_count(2)
                open_unit('色板角色');freeze()
                composer.get_by_role('button',name='为任务创建草稿').click()
                expect(draft().get_by_text('同类、同范围的已有要求')).to_be_visible()
                draft().get_by_role('button',name='保留原要求并放弃此草稿').click()
                assert '#b56d2e' in output.input_value() and '#abcdef' not in output.input_value()
                composer.get_by_role('button',name='冻结选择并生成表达').click()
                composer.get_by_role('button',name='为任务创建草稿').click()
                draft().get_by_role('button',name='替换此要求').click()
                assert '#abcdef' in output.input_value() and '#b56d2e' not in output.input_value()
                assert '必须以红色' in output.input_value()
                page.get_by_role('button',name='系统学习').click()
                expect(page.get_by_test_id('engine-current').locator('svg')).to_have_attribute('data-accent','#b56d2e')
                freeze();composer.get_by_label('目标任务').select_option(label='季度汇报 T05')
                composer.get_by_role('button',name='为任务创建草稿').click()
                page.get_by_role('button',name='实操创作').click()
                expect(page.get_by_test_id('engine-current').locator('svg')).to_have_attribute('data-accent','#abcdef')
                expect(draft().get_by_role('textbox',name='描述',exact=True)).to_have_value('强调色采用 #b56d2e。')
                assert '#b56d2e' not in output.input_value()
                page.get_by_role('button',name='返回任务').click()
                assert '#b56d2e' not in output.input_value()
                page.screenshot(path=str(evidence/f't05-{mode}-{width}-brief.png'),full_page=True)
                with page.expect_download() as dl:page.get_by_role('button',name='下载 Markdown').click()
                final=dl.value.path().read_text(encoding='utf8');assert final==output.input_value()
                (evidence/f't05-{mode}-{width}-confirmed.md').write_text(final,encoding='utf8')
                assert not any(x in final for x in ['strength','D01','像素','时长','平台','背景色'])
                assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
                assert not errors,errors
                if mode=='file':assert not [u for u in requests if u.startswith(('http:','https:'))],requests
                else:assert not [u for u in requests if u.startswith(('http:','https:')) and urlsplit(u).netloc!=urlsplit(url).netloc],requests
                reports.append({'viewport':[width,height],'browser':browser.version,'url':page.url,'requests':requests,'pageErrors':errors,'status':'pass','markdownBase':base,'markdownConfirmed':final});ctx.close()
            browser.close()
    finally:
        if server:server.shutdown();server.server_close()
(evidence/f't05-{mode}-brief.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2))
print(f'PASS T05 {mode}: both viewports; actual selection, drafts, scope, requirements, Markdown downloads and learning/task isolation')
