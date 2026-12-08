"""Compare hosted homepage with lightweight shell versus full scientific bundle.
Chromium emulation, local HTTP, 390x844, 1.6 Mbit/s down, 750 kbit/s up,
150 ms latency, 4x CPU slowdown, cold contexts, service workers blocked.
This isolates first-load costs; actual mobile devices and offline cache preparation differ.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import gzip,json
from playwright.sync_api import sync_playwright
root=Path.cwd()/'dist'
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def do_GET(self):
        if self.path=='/_benchmark-full.html':
            body=(root/'index.html').read_text().replace('assets/shell.js','assets/atlas.js').encode()
            self.send_response(200)
            self.send_header('Content-Type','text/html; charset=utf-8')
            self.send_header('Content-Length',str(len(body)))
            self.end_headers();self.wfile.write(body)
        else:super().do_GET()
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
try:
    result={}
    with sync_playwright() as pw:
        browser=pw.chromium.launch(args=['--no-sandbox'])
        for name,path in [('lightweight',''),('full_bundle_baseline','_benchmark-full.html')]:
            ctx=browser.new_context(viewport={'width':390,'height':844},service_workers='block',is_mobile=True,has_touch=True)
            page=ctx.new_page();session=ctx.new_cdp_session(page)
            session.send('Network.enable');session.send('Network.setCacheDisabled',{'cacheDisabled':True})
            session.send('Network.emulateNetworkConditions',{'offline':False,'latency':150,'downloadThroughput':200000,'uploadThroughput':93750})
            session.send('Emulation.setCPUThrottlingRate',{'rate':4})
            page.goto(base+path,wait_until='load',timeout=90000)
            result[name]=page.evaluate("""()=>{const n=performance.getEntriesByType('navigation')[0];return {domContentLoaded_ms:Math.round(n.domContentLoadedEventEnd),load_ms:Math.round(n.loadEventEnd),script_transfer_bytes:performance.getEntriesByType('resource').filter(r=>r.initiatorType==='script').reduce((n,r)=>n+r.transferSize,0),script_decoded_bytes:performance.getEntriesByType('resource').filter(r=>r.initiatorType==='script').reduce((n,r)=>n+r.decodedBodySize,0)}}""")
            ctx.close()
        browser.close()
    for asset in ['shell.js','atlas.js']:
        content=(root/'assets'/asset).read_bytes()
        result[asset]={'bytes':len(content),'gzip_bytes':len(gzip.compress(content))}
    assert result['shell.js']['bytes']<result['atlas.js']['bytes']*.05
    assert result['lightweight']['script_decoded_bytes']<result['full_bundle_baseline']['script_decoded_bytes']
    print('Slow mobile cold-load measurement:',json.dumps(result,indent=2))
finally:
    server.shutdown()
