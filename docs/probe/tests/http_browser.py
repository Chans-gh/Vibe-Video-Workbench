from pathlib import Path
import os, json, shutil, tempfile, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
root=Path(__file__).resolve().parents[1]
assert (root/'dist/index.html').is_file(), 'build required'
with tempfile.TemporaryDirectory(prefix='T00 HTTP 中文 空格 ') as d:
    target=Path(d)/'Vibe-Video-Workbench'; shutil.copytree(root/'dist',target)
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=d))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/Vibe-Video-Workbench/index.html'
    origin=urlsplit(url).netloc
    with sync_playwright() as p:
        opts={'headless':True}
        if os.environ.get('CHROMIUM_EXECUTABLE'): opts['executable_path']=os.environ['CHROMIUM_EXECUTABLE']
        b=p.chromium.launch(**opts); print('browser',b.version,flush=True)
        c=b.new_context(offline=False,accept_downloads=True,viewport={'width':1280,'height':800})
        page=c.new_page(); requests=[]; errors=[]
        page.on('request',lambda req: requests.append(req.url));page.on('pageerror',lambda e: errors.append(str(e)))
        response=page.goto(url,wait_until='load');assert response and response.ok;print('url',page.url,flush=True)
        expect(page.get_by_test_id('total')).to_contain_text('98.0')
        before=page.get_by_test_id('b-shape').get_attribute('x')
        page.get_by_role('slider',name='位置 A').fill('40');expect(page.get_by_test_id('a-value')).to_have_text('40');assert page.get_by_test_id('b-shape').get_attribute('x')==before
        assert abs(float(page.get_by_test_id('a-shape').get_attribute('x'))-115.2)<1e-6
        page.get_by_role('button',name='卸载 B').click();expect(page.get_by_test_id('b-shape')).to_have_count(0)
        page.get_by_role('button',name='重新挂载 B').click();expect(page.get_by_test_id('b-value')).to_have_text('70');assert page.get_by_test_id('b-shape').get_attribute('x')==before
        with page.expect_download() as dl: page.get_by_role('button',name='导出探针 JSON').click()
        out=Path(d)/'保存.json';dl.value.save_as(out);assert json.loads(out.read_text())=={'schemaVersion':1,'a':40,'b':70}
        page.reload();expect(page.get_by_test_id('a-value')).to_have_text('20');page.get_by_label('导入探针 JSON').set_input_files(out);expect(page.get_by_test_id('a-value')).to_have_text('40');expect(page.locator('[role="status"]')).to_have_text('导入成功')
        bad=Path(d)/'错误.json';bad.write_text('{');page.get_by_label('导入探针 JSON').set_input_files(bad);expect(page.locator('[role="status"]')).to_contain_text('原状态保留');expect(page.get_by_test_id('a-value')).to_have_text('40')
        page.locator('video').evaluate('(v)=>{v.muted=true;return v.play()}');page.wait_for_function("document.querySelector('video').currentTime > 0.1",timeout=8000)
        assert page.url==url,page.url;assert not [u for u in requests if u.startswith(('http:','https:')) and urlsplit(u).netloc!=origin],requests;assert not errors,errors
        (root/'evidence').mkdir(exist_ok=True);page.screenshot(path=str(root/'evidence/http-browser.png'));(root/'evidence/http-browser-result.json').write_text(json.dumps({'browser':b.version,'url':page.url,'requests':requests,'pageErrors':errors,'status':'HTTP subpath automated pass; deployed HTTPS and file URL not tested here'},ensure_ascii=False,indent=2));print('PASS HTTP subpath tests; deployed HTTPS and file URL remain separate');b.close();server.shutdown();server.server_close()
