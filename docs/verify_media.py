#!/usr/bin/env python3
"""P1 research verification utility, not workbench product code.
By default read existing local media only. Explicit --fetch ID enables downloads for selected candidates; HOLD is always skipped.
"""
import argparse,csv,hashlib,json,subprocess,shutil,urllib.request
from pathlib import Path

HERE=Path(__file__).resolve().parent

def digest(path):
    h=hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda:f.read(1024*1024),b''):h.update(chunk)
    return h.hexdigest()

def check(path,row,decode=False):
    o={'ID':row['ID'],'文件名':row['文件名'],'实际字节':'','实际SHA256':'','技术状态':'','ffprobe':'','完整解码':'未运行','人工播放试听':'待核','授权结论':'待核'}
    if not path.is_file():o['技术状态']='缺少文件';return o
    o['实际字节']=path.stat().st_size;o['实际SHA256']=digest(path)
    if o['实际字节']!=int(row['预期字节']) or o['实际SHA256']!=row['预期SHA256']:
        o['技术状态']='大小或SHA256不一致：隔离，不使用';return o
    o['技术状态']='大小与SHA256一致；待解码及人工核验'
    if shutil.which('ffprobe'):
        try:
            a=subprocess.run(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(path)],capture_output=True,text=True,timeout=45)
            if a.returncode: o['技术状态']='ffprobe失败';o['ffprobe']=a.stderr[:500];return o
            info=json.loads(a.stdout);o['ffprobe']=json.dumps({'format':{k:info.get('format',{}).get(k) for k in ['format_name','duration','size']},'streams':[{k:s.get(k) for k in ['codec_name','codec_type','width','height','avg_frame_rate','sample_rate','channels']} for s in info.get('streams',[])]},ensure_ascii=False)
            o['技术状态']='大小与SHA256及ffprobe通过；未完成实际观看/试听'
        except Exception as e:o['技术状态']='ffprobe异常';o['ffprobe']=str(e);return o
    else:o['技术状态']='大小与SHA256一致；缺ffprobe'
    if decode and shutil.which('ffmpeg'):
        try:
            a=subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(path),'-map','0:v?','-map','0:a?','-f','null','-'],capture_output=True,text=True,timeout=240)
            o['完整解码']='通过' if a.returncode==0 else '失败：'+a.stderr[:500]
        except Exception as e:o['完整解码']='异常：'+str(e)
    return o

def main():
    ap=argparse.ArgumentParser(description=__doc__);ap.add_argument('--root',type=Path,default=HERE);ap.add_argument('--fetch',nargs='+',default=[]);ap.add_argument('--decode',action='store_true');ap.add_argument('--output',type=Path,default=HERE/'media_local_check.csv');args=ap.parse_args()
    rows=list(csv.DictReader((HERE/'P1_MEDIA_MANIFEST.csv').open(encoding='utf-8-sig')));known={r['ID'] for r in rows}
    if set(args.fetch)-known:ap.error('Unknown ID: '+','.join(set(args.fetch)-known))
    logs=[]
    for r in rows:
        dest=(args.root/r['拟离线路径']).resolve();root=args.root.resolve()
        if root not in dest.parents:raise ValueError('Unsafe relative path')
        note=''
        if r['v0.4准入状态'].startswith('HOLD'):
            o=check(dest,r,False);o['技术状态']='HOLD：授权待确认；不自动获取/验收';logs.append(o);continue
        if r['ID'] in args.fetch and not dest.exists():
            tmp=dest.with_suffix(dest.suffix+'.part');dest.parent.mkdir(parents=True,exist_ok=True)
            try:
                with urllib.request.urlopen(r['Release URL'],timeout=30) as res,tmp.open('wb') as f:
                    remaining=int(r['预期字节']);received=0
                    while True:
                        block=res.read(1024*1024)
                        if not block:break
                        received+=len(block)
                        if received>remaining:raise ValueError('下载超过清单预期大小')
                        f.write(block)
                if tmp.stat().st_size!=int(r['预期字节']) or digest(tmp)!=r['预期SHA256']:raise ValueError('下载大小或SHA256不匹配')
                tmp.replace(dest)
            except Exception as e:
                note=str(e);tmp.unlink(missing_ok=True)
        o=check(dest,r,args.decode)
        if note:o['技术状态']+='；获取失败：'+note
        logs.append(o)
    args.output.parent.mkdir(parents=True,exist_ok=True)
    with args.output.open('w',encoding='utf-8-sig',newline='') as f:
        w=csv.DictWriter(f,fieldnames=list(logs[0]));w.writeheader();w.writerows(logs)
    print(json.dumps({'total':len(logs),'missing':sum(x['技术状态'].startswith('缺少文件') for x in logs),'hold':sum(x['技术状态'].startswith('HOLD') for x in logs),'hash_match':sum(bool(x['实际SHA256']) and x['实际SHA256']==r['预期SHA256'] for x,r in zip(logs,rows)),'output':str(args.output)},ensure_ascii=False))
if __name__=='__main__':main()
