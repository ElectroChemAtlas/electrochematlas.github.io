"""Exercise PWA manifest, home link, offline cache and offline navigation at two host scopes."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json,tempfile,os
from playwright.sync_api import sync_playwright,expect
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
here=Path.cwd()
manifest=json.loads((here/'dist/site.webmanifest').read_text())
assert manifest['start_url']=='./' and manifest['scope']=='./' and manifest['display']=='standalone'
assert manifest['id']=='./'
for icon in manifest['icons']:
    raw=(here/'dist'/icon['src']).read_bytes()
    assert raw[:8]==b'\x89PNG\r\n\x1a\n'
    w,h=int.from_bytes(raw[16:20],'big'),int.from_bytes(raw[20:24],'big')
    assert icon['sizes']==f'{w}x{h}'
with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
    project=Path(tmp)/'electrochem-atlas'
    project.symlink_to(here/'dist',target_is_directory=True)
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--no-sandbox'])
    for i,root in enumerate([here/'dist',Path(tmp)]):
        server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(root)))
        Thread(target=server.serve_forever,daemon=True).start()
        base=f'http://127.0.0.1:{server.server_port}/'+('electrochem-atlas/' if i else '')
        ctx=browser.new_context(viewport={'width':390,'height':844})
        p=ctx.new_page()
        errors=[]
        p.on('pageerror',lambda err:errors.append(str(err)))
        assert p.goto(base+'learn/oer/').status==200
        assert p.locator('link[rel=manifest]').evaluate('e=>e.href')==base+'site.webmanifest'
        p.wait_for_function('navigator.serviceWorker.controller !== null',timeout=120000)
        assert p.evaluate('async()=> (await navigator.serviceWorker.ready).scope')==base
        keys=p.evaluate('async()=>{const keys=await caches.keys();return (await caches.open(keys.find(k=>k.startsWith("electrochem-atlas-")))).keys().then(x=>x.map(r=>r.url));}')
        expected={base+('' if f.parent==(here/'dist') else f.parent.relative_to(here/'dist').as_posix()+'/') for f in (here/'dist').rglob('index.html')}
        assert expected.issubset(set(keys)),sorted(expected-set(keys))
        assert base+'explore/ionic-strength/' in keys
        ctx.set_offline(True)
        p.locator('.brand').click()
        expect(p.locator('h1')).to_have_text('ElectroChem Atlas')
        assert p.locator('#install-atlas').count()==1
        assert p.locator('.hero-topic-link').count()==4
        p.locator('.hero-topic-link').first.click();assert p.url.endswith('/learn/potential/')
        p.locator('.brand').click();expect(p.locator('h1')).to_have_text('ElectroChem Atlas')
        p.goto(base+'explore/ionic-strength/')
        p.locator('[name=c2]').fill('10')
        assert '40' in p.locator('.readout strong').inner_text()
        with p.expect_download() as save:p.locator('#csv').click()
        assert save.value.suggested_filename=='ionic-strength.csv'
        p.goto(base+'explore/ir-tafel/')
        expect(p.locator('#it-main svg')).to_be_visible()
        p.locator('#it-f').fill('100')
        expect(p.locator('#it-insight')).to_contain_text('fitted slope is 35 mV/dec')
        p.goto(base+'search/?q=RRDE')
        assert p.locator('#results .row').count()>0
        p.goto(base+'lab/#protocol-0')
        expect(p.locator('#protocol-0')).to_be_visible()
        expect(p.locator('#protocol-0')).to_have_attribute('open','')
        p.locator('#protocol-search').fill('Three-electrode CV')
        assert p.locator('.protocol-card:visible').count()==1
        p.goto(base+'characterization/')
        p.locator('[data-category="xray"]').click()
        assert p.locator('#method-catalog .method-card:visible').count()==3
        p.goto(base+'virtual-lab/')
        p.locator('#ws-experiment').select_option('eis')
        assert p.locator('#ws-lab-output .plot').first.is_visible()
        assert p.locator('#ws-lab-output table').count()==0
        assert p.locator('#ws-cell svg').get_attribute('viewBox')=='0 0 480 380'
        p.locator('#ws-send').click()
        p.locator('#ws-analyze').click()
        assert 'Rct' in p.locator('#ws-analysis-output').inner_text()
        p.locator('#rd-data-tab').click();p.locator('#rd-demo').click();p.locator('#rd-confirm').click()
        expect(p.locator('#rd-active')).to_contain_text('Synthetic teaching data')
        p.locator('#rd-op-preview').click();p.locator('#rd-apply').click()
        expect(p.locator('#rd-active')).to_contain_text('1 applied operations')
        assert p.locator('#rd-plot svg').is_visible()
        p.locator('#rd-fit-tab').click();p.locator('#rd-fit-example').click()
        expect(p.locator('#ra-fit-status')).to_contain_text('synthetic example loaded')
        p.locator('#rd-fit-run').click();expect(p.locator('#ra-fit-status')).to_contain_text('output rows')
        p.goto(base+'surface-explorer/');assert 'atoms/nm²' in p.locator('#adv-surface-summary').inner_text()
        p.goto(base+'mechanism-library/');p.locator('#mp-reaction').select_option('her');p.locator('#mp-path').select_option('volmer-tafel')
        p.locator('#mp-next').click();p.locator('#mp-next').click()
        assert 'Cycle complete' in p.locator('#mp-output').inner_text()
        p.locator('#mp-reaction').select_option('co2rr');p.locator('#mp-path').select_option('formic-acid')
        p.locator('#mp-next').click();assert 'Cycle complete' in p.locator('#mp-output').inner_text()
        p.locator('#mp-comparison summary').click();assert 'Different net species balances' in p.locator('#mp-compare-output').inner_text()
        p.locator('#mp-reaction').select_option('oer');p.locator('#mp-energetics summary').click()
        assert p.locator('#mp-energy-result svg').is_visible()
        p.goto(base+'virtual-lab/')
        for experiment in ['cv-kinetic','cv-surface-kinetic']:
            p.locator('#ws-experiment').select_option(experiment)
            assert p.locator('.kinetic-cv-diagnostics .plot').count()==2
            with p.expect_download() as save:p.locator('#ws-lab-export').click()
            assert save.value.suggested_filename=='atlas-synthetic-'+experiment+'.csv'
        for experiment in ['seccm','atr-seiras','xrd-pattern','operando-sync']:
            p.locator('#ws-experiment').select_option(experiment)
            assert p.locator('#ws-lab-output .plot').first.is_visible()
            assert p.locator('#ws-lab-output table').count()==0
        p.locator('#ws-send').click();p.locator('#ws-analyze').click()
        assert p.locator('#ws-analysis-output .plot').first.is_visible()
        p.goto(base+'mechanism-library/')
        p.locator('#mp-reaction').select_option('quinone-redox');p.locator('#mp-path').select_option('two-electron')
        assert p.locator('#mp-medium').input_value()=='aprotic'
        p.locator('#mp-next').click();assert 'Net product sequence complete' in p.locator('#mp-output').inner_text()
        p.goto(base+'advanced-lab/');p.locator('#adv-experiment').select_option('xps');assert p.locator('#adv-output .plot').is_visible()
        p.goto(base+'materials/pd/');assert 'octahedral' in p.locator('main').inner_text()
        p.goto(base+'characterization/xps/');assert p.locator('math').count()==1
        p.goto(base+'learn/rotation/');p.get_by_role('link',name='Explore this concept in the knowledge map').click()
        assert p.locator('#lib-map-select').input_value()=='rotation'
        p.goto(base+'comparison/');p.locator('#adv-kind').select_option('method')
        p.locator('#adv-left').select_option('xps');p.locator('#adv-right').select_option('xas')
        assert p.locator('#adv-comparison article').count()==2 and p.locator('#adv-comparison math').count()==2
        p.locator('#adv-comparison article').first.get_by_role('link',name='Read full profile').click()
        assert p.url.endswith('/characterization/xps/')
        assert p.locator('.lib-instrument').is_visible()
        p.goto(base+'learn/diffusion/#experimental-case')
        p.locator('[data-ec-reveal]').click()
        expect(p.locator('[data-ec-control]')).to_be_visible()
        p.locator('[data-ec-window]').select_option('late')
        expect(p.locator('[data-ec-results] .ec-case-result')).to_have_count(2)
        assert p.locator('[data-ec-results] [role=alert]').count()==0
        p.goto(base+'research/?analysis=chrono')
        expect(p.locator('#rd-legacy-tab')).to_have_attribute('aria-pressed','true')
        expect(p.locator('#ws-mode')).to_have_value('chrono')
        expect(p.locator('#ws-raw')).to_be_visible()
        p.locator('#ws-analyze').click()
        expect(p.locator('#ws-export')).to_be_enabled()
        p.goto(base+'learn/impedance/#experimental-case')
        p.locator('[data-ec-reveal]').click()
        expect(p.locator('.ec-case-result').last).to_contain_text('Independent repeat spectrum')
        assert p.locator('[data-ec-results] [role=alert]').count()==0
        p.goto(base+'learn/faradaic/#experimental-case')
        p.locator('[data-ec-reveal]').click()
        expect(p.locator('.ec-case-result').last).to_contain_text('80 ± 3.67 percentage points')
        p.goto(base+'learn/diffusion/#guided-investigation')
        p.locator('[data-foundation-load="later"]').click()
        expect(p.locator('#model [name=t]')).to_have_value('4')
        expect(p.locator('[data-foundation-status]')).to_contain_text('loaded')
        expect(p.locator('[data-foundation-visual] svg')).to_be_visible()
        p.goto(base+'learn/cv-method/')
        p.locator('[data-fv-scrub]').focus();p.keyboard.press('End')
        expect(p.locator('[data-fv-cursor-status]')).to_contain_text('End of return sweep')
        p.goto(base+'knowledge-map/?focus=equation%3Anernst')
        p.locator('#kg-open-resource').click()
        expect(p.locator('#equation-nernst')).to_have_attribute('open','')
        p.goto(base+'knowledge-map/?focus=experiment%3Aeis')
        p.locator('#kg-open-resource').click()
        expect(p.locator('#ws-experiment')).to_have_value('eis')
        p.goto(base+'knowledge-map/?focus=rotation');assert p.locator('#lib-map-select').input_value()=='rotation'
        assert p.locator('.lib-map-center h2').inner_text()
        p.goto(base+'learn/quinone-redox/')
        assert p.locator('.v03-network').is_visible()
        p.goto(base+'paths/');assert p.locator('.learning-path').count()==15
        p.locator('[data-study-enable]').click()
        p.locator('#course-first-principles summary').click()
        p.locator('#course-first-principles [data-course-resume]').click()
        p.locator('[data-study-mark]').click()
        p.reload()
        expect(p.locator('[data-study-mark]')).to_have_text('Unmark lesson')
        p.goto(base+'learn/diffusion/')
        expect(p.locator('.study-figure svg')).to_be_visible()
        p.locator('[name=study-choice][value="0"]').check()
        p.locator('[data-exercise-check]').click()
        expect(p.locator('[data-exercise-feedback]')).to_contain_text('Correct')
        p.locator('[data-study-disable]').click()
        p.goto(base+'rights/');assert 'Historical grants' in p.locator('main').inner_text()
        p.goto(base+'nonexistent/deep/path/')
        expect(p.locator('h1')).to_have_text('Page unavailable offline')
        p.get_by_role('link',name='Return to Atlas home').click()
        expect(p.locator('h1')).to_have_text('ElectroChem Atlas')
        assert not errors,errors
        ctx.close();server.shutdown()
    browser.close()
print('PWA manifest, icon dimensions, release cache, scope isolation, offline model, search, lessons, rights, navigation and fallback passed.')
