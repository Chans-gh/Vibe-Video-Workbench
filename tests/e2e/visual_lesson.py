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
with tempfile.TemporaryDirectory(prefix='T04 中文 空格 ') as tmp:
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
                current=page.get_by_test_id('engine-current').locator('svg')
                scene=page.get_by_label('实验场景')
                def source_text():
                    return current.locator('text').evaluate_all("(nodes)=>nodes.map(n=>[n.dataset.textId,n.textContent,n.dataset.original])")
                open_unit('色板角色')
                expect(page.get_by_test_id('experiment-status')).to_have_text('完整非媒体实验')
                colors={'background':('背景色','#f5efe6'),'primary':('主色','#125566'),'secondary':('辅助色','#cbd4e5'),'accent':('强调色','#a62350'),'text':('文字色','#202b38')}
                for key,(label,value) in colors.items():
                    page.get_by_label(label,exact=True).fill(value)
                    node=current.locator('text').first if key=='text' else current.locator(f'rect[data-role="{key}"]').first
                    expect(node).to_have_attribute('fill',value)
                original=source_text();assert all(a[1]==a[2] for a in original)
                hexfield=page.get_by_label('强调色 HEX',exact=True)
                hexfield.fill('#bad');hexfield.press('Enter');expect(hexfield).to_have_attribute('aria-invalid','true')
                expect(current.locator('[data-role="accent"]')).to_have_attribute('fill','#a62350')
                hexfield.fill('#b23456');hexfield.press('Enter');expect(hexfield).to_have_attribute('aria-invalid','false')
                page.get_by_role('button',name='交换两色').click()
                expect(current.locator('rect[data-role="primary"]').first).to_have_attribute('fill','#b23456')
                expect(current.locator('rect[data-role="accent"]')).to_have_attribute('fill','#125566')
                expect(current.locator('rect[data-role="background"]')).to_have_attribute('fill','#f5efe6')
                expect(current.locator('rect[data-role="secondary"]')).to_have_attribute('fill','#cbd4e5')
                expect(current.locator('text').first).to_have_attribute('fill','#202b38')
                assert source_text()==original
                expect(page.get_by_role('region',name='颜色面积观察')).to_contain_text('文字色不计面积')
                page.get_by_role('button',name='显示只读基准').click()
                expect(page.get_by_test_id('engine-baseline').locator('rect[data-role="accent"]')).to_have_attribute('fill','#b56d2e')
                page.screenshot(path=str(evidence/f't04-{mode}-{width}-palette.png'),full_page=True)
                page.get_by_role('button',name='隐藏只读基准').click()
                page.get_by_role('button',name='复位强调色').click()
                expect(current.locator('rect[data-role="accent"]')).to_have_attribute('fill','#b56d2e')
                expect(current.locator('rect[data-role="primary"]').first).to_have_attribute('fill','#b23456')
                page.get_by_role('button',name='选择迁移字段（1）').click()
                page.get_by_role('checkbox',name='主色',exact=False).check()
                page.get_by_role('button',name='预览参数迁移').click()
                expect(page.get_by_test_id('transfer-diff')).to_contain_text('主色')
                expect(page.get_by_test_id('transfer-diff')).to_contain_text('强调色')
                page.get_by_role('button',name='确认迁移').click()
                scene.select_option('S02')
                expect(current.locator('rect[data-role="primary"]').first).to_have_attribute('fill','#b23456')
                expect(current.locator('rect[data-role="background"]')).to_have_attribute('fill','#ffffff')
                open_unit('排版参数与文字层级');original=source_text()
                for role,label,text_id in [('title','标题','title'),('body','正文','body'),('auxiliary','辅助文字','auxiliary')]:
                    page.get_by_role('combobox',name='文字角色').select_option(role)
                    page.get_by_label(label+'字号',exact=True).fill('40')
                    page.get_by_label(label+'字距',exact=True).fill('8')
                    page.get_by_label(label+'行距',exact=True).fill('2')
                    page.get_by_role('combobox',name=label+'字重').select_option('900')
                    page.get_by_role('combobox',name=label+'对齐').select_option('right')
                    el=current.locator(f'text[data-text-id="{text_id}"]')
                    for attr,value in {'font-size':'40','font-weight':'900','letter-spacing':'8','data-line-height':'2','text-anchor':'end'}.items():expect(el).to_have_attribute(attr,value)
                    assert source_text()==original
                expect(page.locator('[data-observation="text-overflow"]').first).to_be_visible()
                assert int(current.get_attribute('data-measured-overflow'))>0
                body=current.locator('text[data-text-id="body"] tspan')
                assert body.count()>1
                assert abs(float(body.nth(1).get_attribute('y'))-float(body.first.get_attribute('y'))-80)<1e-6
                page.screenshot(path=str(evidence/f't04-{mode}-{width}-type-extreme.png'),full_page=True)
                page.get_by_role('button',name='复位当前文字角色').click()
                expect(current.locator('text[data-text-id="auxiliary"]')).to_have_attribute('font-size','13')
                expect(current.locator('text[data-text-id="body"]')).to_have_attribute('font-size','40')
                page.get_by_role('button',name='复位当前焦点').click()
                assert source_text()==original
                open_unit('时长、比例、像素');expect(page.get_by_test_id('experiment-status')).to_have_text('画幅部分实验')
                ratio=page.get_by_role('combobox',name='画幅比例',exact=True);strategy=page.get_by_role('combobox',name='适配策略',exact=True)
                combinations=[]
                for sid in ['S01','S02']:
                    scene.select_option(sid);page.get_by_role('button',name='复位整场景').click()
                    original=source_text()
                    for rr in ['16:9','9:16','1:1']:
                        ratio.select_option(rr)
                        for st in ['crop','letterbox','reflow']:
                            strategy.select_option(st);expect(current).to_have_attribute('data-ratio',rr);expect(current).to_have_attribute('data-strategy',st)
                            w,h=map(int,rr.split(':'));box=current.bounding_box();assert box and abs(box['width']/box['height']-w/h)<.01
                            matrix=current.locator('g').evaluate('(g)=>{const m=g.getCTM();return [m.a,m.d,m.e,m.f]}');assert abs(matrix[0]-matrix[1])<1e-6
                            loss=float(current.get_attribute('data-loss'))
                            assert source_text()==original
                            if st=='crop' and rr!='16:9':assert loss>0
                            else:assert abs(loss)<1e-6
                            if st=='letterbox':assert matrix[2]>=-1e-6 and matrix[3]>=-1e-6
                            if st=='reflow':
                                assert matrix[2]>=-1e-6 and matrix[3]>=-1e-6
                                expect(current).to_have_attribute('data-measured-overflow','0')
                            combinations.append({'scene':sid,'ratio':rr,'strategy':st,'loss':loss,'matrix':matrix})
                            if rr=='9:16':page.screenshot(path=str(evidence/f't04-{mode}-{width}-{sid}-{st}.png'),full_page=True)
                assert len(combinations)==18
                page.get_by_role('button',name='选择迁移字段（1）').click()
                fields=page.get_by_role('group',name='只迁移勾选字段，不修改其他字段')
                assert fields.get_by_role('checkbox').count()==2
                assert fields.get_by_role('checkbox',name='画幅比例',exact=False).is_checked()
                assert not fields.get_by_role('checkbox',name='适配策略',exact=False).is_checked()
                assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
                assert not errors,errors
                if mode=='file':assert not [u for u in requests if u.startswith(('http:','https:'))],requests
                else:assert not [u for u in requests if u.startswith(('http:','https:')) and urlsplit(u).netloc!=urlsplit(url).netloc],requests
                reports.append({'viewport':[width,height],'browser':browser.version,'url':page.url,'requests':requests,'pageErrors':errors,'status':'pass','combinations':combinations});ctx.close()
            browser.close()
    finally:
        if server:server.shutdown();server.server_close()
(evidence/f't04-{mode}-lesson.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2))
print(f'PASS T04 {mode}: both viewports; 5 colors, 15 typography fields, all 18 scene/ratio/strategy combinations')
