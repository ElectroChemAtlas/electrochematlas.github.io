"""Run from the project root after npm run build (Python Playwright + Chromium)."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import unquote, urlsplit
import tempfile, os, json
from playwright.sync_api import sync_playwright,expect
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
here=Path.cwd()
release=json.loads((here/'package.json').read_text())['version']

def check_atlas_navigation(p, start, offline=False):
    """The OER cross-link path must be reversible without losing reading position."""
    p.set_viewport_size({'width':390,'height':844})
    p.goto(start)
    back=p.locator('#atlas-back')
    forward=p.locator('#atlas-forward')
    expect(back).to_be_disabled()
    expect(forward).to_be_disabled()
    oer=p.locator('#reaction-catalog a[href*="learn/oer"]').first
    oer.evaluate("el=>el.scrollIntoView({block:'center'})")
    y=p.evaluate('scrollY')
    oer.click()
    expect(p.locator('h1')).to_contain_text('Oxygen evolution')
    expect(back).to_be_enabled()
    expect(forward).to_be_disabled()
    expect(p.locator('nav[aria-label="Breadcrumb"]')).to_be_visible()
    back.click()
    expect(p.locator('#reaction-catalog')).to_be_visible()
    p.wait_for_function("(y)=>Math.abs(scrollY-y)<12",arg=y)
    expect(forward).to_be_enabled()
    forward.click()
    expect(p.locator('h1')).to_contain_text('Oxygen evolution')
    # Cross-links from the article must create another real history entry.
    link=p.locator('main a[href*="explore/oer-che"]').first
    link.evaluate("el=>el.scrollIntoView({block:'center'})")
    article_y=p.evaluate('scrollY')
    link.click()
    p.wait_for_url('**/explore/oer-che'+('' if offline else '/')+'**')
    back.click()
    expect(p.locator('h1')).to_contain_text('Oxygen evolution')
    p.wait_for_function("(y)=>Math.abs(scrollY-y)<12",arg=article_y)
    p.go_back()
    expect(p.locator('#reaction-catalog')).to_be_visible()
    p.wait_for_function("(y)=>Math.abs(scrollY-y)<12",arg=y)
    # A new link after Back replaces the abandoned forward branch.
    p.locator('#reaction-catalog a[href*="learn/her"]').first.click()
    expect(forward).to_be_disabled()
    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')



def check_origins_discover(p,base,offline=False):
    """Both modes share the same state and mobile graphs stay in view during parameter edits."""
    route=base+('#/explore/origins-activity?reaction=OER' if offline else 'explore/origins-activity/?reaction=OER')
    p.set_viewport_size({'width':390,'height':844})
    p.goto(route)
    expect(p.locator('#od-landing')).to_be_visible()
    expect(p.locator('#oa-expert')).to_be_hidden()
    p.locator('#od-landing [data-od-mode="discover"]').click()
    expect(p.locator('#od-plot svg')).to_be_visible()
    expect(p.locator('#od-interface svg')).to_be_visible()
    p.locator('#od-reset').click()
    p.locator('[data-od-cluster="sites"] .od-bubble').click()
    p.locator('[data-od-param="active"]').click()
    p.locator('#od-value').evaluate("el=>{el.value='50';el.dispatchEvent(new Event('input',{bubbles:true}))}")
    expect(p.locator('#od-sites')).to_have_text('0.5×')
    expect(p.locator('#od-current')).to_have_text('0.5×')
    p.locator('#od-micro').click()
    expect(p.locator('#od-insight')).to_contain_text('Inlaid microdisk')
    expect(p.locator('#od-insight')).to_contain_text('4Dr')
    expect(p.locator('#od-interface')).to_contain_text('2r = 10 µm')
    before=p.locator('#od-interface svg text').all_text_contents()
    p.locator('#od-value').focus()
    p.locator('#od-value').press('ArrowRight')
    p.wait_for_function("(before)=>JSON.stringify([...document.querySelectorAll('#od-interface svg text')].map(e=>e.textContent))!==JSON.stringify(before)",arg=before)
    assert p.locator('#od-sites').inner_text()!='1×'
    assert p.locator('#od-current').inner_text()!='1×'
    for width,height in [(390,844),(360,640),(1280,900)]:
        p.set_viewport_size({'width':width,'height':height})
        p.locator('#od-discover').evaluate("el=>el.scrollIntoView({block:'start',behavior:'instant'})")
        # Keep the original simultaneous-visibility requirement; report actual
        # geometry on failure so a layout regression can be diagnosed precisely.
        try:
            p.wait_for_function("""()=>['od-plot','od-interface','od-editor'].every(id=>{
              const el=document.getElementById(id),r=el.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+2&&r.height>0;
            })""",timeout=5000)
        except Exception as exc:
            bounds=p.evaluate("""()=>Object.fromEntries(['main','oa-lab','od-discover','od-plot','od-interface','od-editor'].map(id=>{
              const e=document.getElementById(id),r=e.getBoundingClientRect();return [id,{top:r.top,bottom:r.bottom,width:r.width,height:r.height,scrollHeight:e.scrollHeight,clientHeight:e.clientHeight}];
            }))""")
            raise AssertionError(f'Discover viewport {width}×{height}: {bounds}') from exc
        for selector in ['#od-plot svg','#od-interface svg']:
            box=p.locator(selector).bounding_box()
            assert box and box['width']>0 and box['height']>0, (width,height,selector,box)
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
    p.locator('#od-motion').click()
    expect(p.locator('#od-interface')).to_have_class(__import__('re').compile('od-paused'))
    p.locator('#od-motion').click()
    p.locator('#od-discover [data-od-mode="expert"]').click()
    expect(p.locator('#oa-plot svg')).to_be_visible()
    expect(p.locator('#oa-geometry')).to_have_value('microdisk')
    expect(p.locator('#oa-reaction')).to_have_value('ORR')
    expect(p.locator('#oa-mode')).to_have_value('reactant')
    assert float(p.locator('[data-oa-group="global"][data-oa-field="radius"]').input_value())>5
    p.locator('#oa-expert-nav [data-od-mode="discover"]').click()
    expect(p.locator('#od-insight')).to_contain_text('Inlaid microdisk')
    expect(p.locator('#od-discover')).to_be_visible()
    assert 'mode=discover' in p.url and 'reaction=ORR' in p.url
    p.reload()
    expect(p.locator('#od-discover')).to_be_visible()
    expect(p.locator('#od-insight')).to_contain_text('Inlaid microdisk')
    assert p.locator('#od-sites').inner_text()!='1×'
    p.locator('#od-discover [data-od-mode="landing"]').click()
    expect(p.locator('#od-landing')).to_be_visible()

def check_origins_lab(p,base,offline=False):
    """Specialist activity workbench; actual controls, routes, exports, state and responsive layout."""
    route=base+('#/explore/origins-activity?reaction=OER&mode=expert' if offline else 'explore/origins-activity/?reaction=OER&mode=expert')
    p.goto(route)
    expect(p.locator('#oa-plot svg')).to_be_visible()
    expect(p.locator('#oa-results table')).to_be_visible()
    field=p.locator('[data-oa-group="top"][data-oa-field="density"]')
    p.locator('#oa-level').select_option('beginner')
    p.locator('#oa-reset').click()
    p.locator('[data-oa-guide="0"]').click()
    expect(p.locator('#oa-live-current')).to_have_text('2×')
    expect(p.locator('#oa-live-sites')).to_have_text('2×')
    expect(p.locator('#oa-live-tof')).to_have_text('1×')
    p.locator('[data-oa-guide="1"]').click()
    expect(p.locator('#oa-live-current')).to_have_text('2×')
    expect(p.locator('#oa-live-sites')).to_have_text('1×')
    expect(p.locator('#oa-live-tof')).to_have_text('2×')
    p.locator('#oa-experiment').select_option('0')
    p.locator('#oa-apply').click()
    expect(field).to_have_value('20')
    expect(p.locator('#oa-explain')).to_contain_text('faradaic current ratio 2')
    p.locator('#oa-experiment').select_option('6')
    p.locator('#oa-apply').click()
    expect(p.locator('#oa-explain')).to_contain_text('faradaic current ratio 1;')
    # Learning level reveals groups without mutating values.
    p.locator('#oa-level').select_option('advanced')
    expect(field).to_have_value('20')
    p.locator('#oa-geometry').select_option('cylinder')
    side_tof=p.locator('[data-oa-group="side"][data-oa-field="tof"]')
    def assert_pinned():
        box=p.locator('#oa-live').bounding_box()
        assert box and 0 <= box['y'] <= 90 and box['y']+box['height'] < p.viewport_size['height'],box
        assert p.locator('#oa-live').evaluate('el=>getComputedStyle(el).position')=='sticky'
    for width in [390,1280]:
        p.set_viewport_size({'width':width,'height':844})
        side_tof.evaluate("el=>el.scrollIntoView({block:'center'})")
        p.wait_for_function("()=>{const r=document.getElementById('oa-live').getBoundingClientRect();return r.top>=0&&r.top<=90&&r.bottom<innerHeight}")
        assert_pinned()
    p.set_viewport_size({'width':390,'height':844})
    side_tof.evaluate("el=>el.scrollIntoView({block:'center'})")
    before=p.locator('#oa-live-current').inner_text()
    side_tof.fill('20')
    expect(p.locator('#oa-live-current')).not_to_have_text(before)
    assert_pinned()
    p.locator('#oa-collapse').click()
    expect(p.locator('#oa-plot')).to_be_hidden()
    expect(p.locator('#oa-live-current')).to_be_visible()
    p.locator('#oa-collapse').click()
    expect(p.locator('#oa-plot svg')).to_be_visible()
    p.locator('#oa-pin').click()
    assert p.locator('#oa-live').evaluate('el=>getComputedStyle(el).position')=='static'
    expect(p.locator('#oa-return')).to_be_visible()
    p.locator('#oa-return').click()
    expect(p.locator('#oa-pin')).to_have_attribute('aria-pressed','true')
    expect(p.locator('#oa-return')).to_be_hidden()
    p.set_viewport_size({'width':1280,'height':900})
    help_box=field.locator('xpath=../..').locator('details.oa-help')
    help_box.locator('summary').click()
    expect(help_box.locator('p')).to_contain_text('Candidate-site molar density')
    p.locator('#oa-level').select_option('beginner')
    assert not side_tof.is_visible()
    p.locator('#oa-level').select_option('advanced')
    expect(side_tof).to_have_value('20')
    p.locator('#oa-mode').select_option('combined')
    p.locator('#oa-view').select_option('concentration')
    expect(p.locator('#oa-plot svg')).to_be_visible()
    p.locator('#oa-view').select_option('current')
    for w in [360,390,1280]:
        p.set_viewport_size({'width':w,'height':900})
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
    with p.expect_download() as save:p.locator('#oa-csv').click()
    assert len(save.value.path().read_text().splitlines())==142
    p.locator('#oa-dyn-run').evaluate('el=>el.closest("details").open=true')
    p.locator('#oa-dyn-run').click()
    expect(p.locator('#oa-dyn-plot svg')).to_be_visible()
    p.locator('#oa-op-run').evaluate('el=>el.closest("details").open=true')
    p.locator('#oa-op-run').click()
    expect(p.locator('#oa-op-spectrum svg')).to_be_visible()
    p.locator('#oa-share').click()
    expect(p.locator('#oa-share-url')).to_have_value(__import__('re').compile('config='))
    p.locator('#oa-lab a[href*="learn/active-sites-tof"]').first.click()
    expect(p.locator('h1')).to_contain_text('Active Sites')
    p.go_back()
    expect(p.locator('#oa-geometry')).to_have_value('cylinder')
    expect(p.locator('#oa-mode')).to_have_value('combined')
    expect(p.locator('#oa-level')).to_have_value('advanced')
    expect(p.locator('[data-oa-group="side"][data-oa-field="tof"]')).to_have_value('20')
    expect(p.locator('#oa-plot svg')).to_be_visible()

with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
    project=Path(tmp)/'electrochem-atlas'
    project.symlink_to(here/'dist',target_is_directory=True)
    servers=[]
    for root in [here/'dist',Path(tmp)]:
        server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(root)))
        Thread(target=server.serve_forever,daemon=True).start()
        servers.append(server)
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--no-sandbox'])
    errors=[]; externals=[]
    def new_test_page():
        page=browser.new_page(service_workers='block',accept_downloads=True)
        page.on('pageerror',lambda err:errors.append(str(err)))
        page.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
        page.on('request',lambda req:externals.append(req.url) if urlsplit(req.url).scheme in ('http', 'https') and urlsplit(req.url).hostname != '127.0.0.1' else None)
        return page
    p=None
    for i,server in enumerate(servers):
        if p is not None:p.context.close()
        p=new_test_page()
        base=f'http://127.0.0.1:{server.server_port}/'+('electrochem-atlas/' if i else '')
        check_atlas_navigation(p,base+'reactions/')
        p.set_viewport_size({'width':1280,'height':900})
        check_origins_discover(p,base)
        check_origins_lab(p,base)
        # Retired case is absent from both the published site and the generated offline application.
        assert not (here/'dist/learn/pd-case/index.html').exists()
        for asset in ['assets/atlas.js','offline.html','sw.js',*[str(x.relative_to(here/'dist')) for x in (here/'dist').rglob('index.html')]]:
            body=(here/'dist'/asset).read_text()
            for removed in ['pd-case','Peroxide yield above 100%','Pd appears to give two electrons','Seven controls for an apparent two-electron result']:
                assert removed not in body,(asset,removed)
        p.goto(base+'analyze/')
        assert p.locator('#symptom-0,#symptom-1').count()==0
        expect(p.locator('#symptom-2 summary')).to_have_text('ECSA changes between cycles')
        p.goto(base+'search/?q=Pd+appears+to+give+two+electrons')
        assert p.locator('a[href*="pd-case"],a[href*="symptom-1"]').count()==0
        for file in sorted((here/'dist').rglob('index.html')):
            route=file.parent.relative_to(here/'dist').as_posix()
            route='' if route=='.' else route+'/'
            assert p.goto(base+route).status==200
            assert p.locator('h1').inner_text()
            assert p.locator('.brand').get_attribute('aria-label')=='ElectroChem Atlas home'
            assert p.locator('link[rel=manifest]').count()==1
            expect(p.locator('footer').get_by_role('link', name='Dr. Pouya Hosseini', exact=True)).to_have_attribute('href', 'https://drpouyahosseini.github.io/')
            assert 'v'+release+' · Scientific review pending' in p.locator('footer').inner_text()
            assert p.locator('.brand .mark').text_content() == 'Ec'
            assert p.locator('link[rel=icon]').get_attribute('href').startswith('data:image/svg+xml,')
            if (route.startswith('explore/') and route not in ('explore/','explore/ir-tafel/','explore/origins-activity/')) or p.locator('[data-article-model]').count(): assert p.locator('.readout strong').inner_text()
            if route=='explore/ir-tafel/':expect(p.locator('#it-main svg')).to_be_visible()
            if route=='explore/origins-activity/':expect(p.locator('#od-landing')).to_be_visible()
            for u in p.locator('a[href]').evaluate_all('(as)=>as.map(a=>a.href)'):
                if u.startswith(base):
                    local=unquote(urlsplit(u[len(base):]).path).strip('/')
                    assert (here/'dist'/local/'index.html').is_file() or (here/'dist'/local).is_file(),u
        # Curriculum filters share the existing lesson registry, including old chapter anchors.
        p.goto(base+'learn/')
        total=p.locator('[data-lesson-id]').count()
        assert total==78
        expect(p.locator('#curriculum-status')).to_contain_text(f'{total} of {total} lessons')
        p.locator('#curriculum-subject').select_option('foundations')
        p.locator('#curriculum-level').select_option('foundations')
        p.locator('#curriculum-query').fill('electrochemical potential')
        expect(p.locator('[data-lesson-id="electrochemical-potential"]')).to_be_visible()
        expect(p.locator('[data-lesson-id="xps"]')).not_to_be_visible()
        p.locator('#curriculum-query').fill('no-such-lesson-9876')
        expect(p.locator('#curriculum-status')).to_contain_text('No matching lessons')
        p.evaluate("location.hash='chapter-10'")
        expect(p.locator('#chapter-10')).to_have_attribute('open','')
        expect(p.locator('#curriculum-query')).to_have_value('')
        p.locator('#curriculum-query').fill('CO2RR')
        expect(p.locator('[data-lesson-id="co2rr"]')).to_be_visible()
        p.locator('#curriculum-reset').click()
        for width in [360,390,768,1440]:
            p.set_viewport_size({'width':width,'height':900})
            p.locator('#curriculum-subject').select_option('kinetics-transport')
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
            if i==0:
                Path('screenshots').mkdir(exist_ok=True)
                p.screenshot(path=f'screenshots/curriculum-{width}.png',full_page=True,animations='disabled')
        p.set_viewport_size({'width':1280,'height':900})
        p.locator('#curriculum-reset').click()
        # Learning progress is opt-in, shared across courses by stable lesson ID, and resettable.
        p.goto(base+'paths/')
        assert p.locator('.learning-path').count()==15
        expect(p.locator('[data-study-enable]')).to_be_visible()
        p.locator('[data-study-enable]').click()
        p.locator('#course-first-principles summary').click()
        p.locator('#course-first-principles [data-course-resume]').click()
        assert 'course=first-principles' in p.url
        p.locator('[data-study-mark]').click()
        p.reload()
        expect(p.locator('[data-study-mark]')).to_have_text('Unmark lesson')
        p.get_by_role('link',name='Next lesson →').click()
        expect(p.locator('h1')).to_have_text('Inside a three-electrode cell')
        p.locator('[data-exercise-check]').click()
        expect(p.locator('[data-exercise-feedback]')).to_contain_text('Select an answer')
        p.locator('[name=study-choice][value="0"]').check()
        p.locator('[data-exercise-check]').click()
        expect(p.locator('[data-exercise-feedback]')).to_contain_text('Not quite')
        p.locator('[data-exercise-retry]').click()
        p.locator('[name=study-choice][value="1"]').check()
        p.locator('[data-exercise-check]').click()
        expect(p.locator('[data-exercise-feedback]')).to_contain_text('Correct')
        p.goto(base+'paths/#course-first-principles')
        expect(p.locator('#course-first-principles [data-course-count]')).to_contain_text('1/14')
        expect(p.locator('#course-first-principles [data-course-resume]')).to_contain_text('Resume')
        p.locator('[data-study-reset]').click()
        expect(p.locator('#course-first-principles [data-course-count]')).to_contain_text('0/14')
        p.locator('[data-study-disable]').click()
        expect(p.locator('[data-study-enable]')).to_be_visible()
        p.goto(base+'learn/potential/')
        p.locator('[data-exercise-value]').fill('invalid')
        p.locator('[data-exercise-check]').click()
        expect(p.locator('[data-exercise-feedback]')).to_contain_text('finite numerical value')
        p.locator('[data-exercise-next]').click()
        expect(p.locator('[data-exercise-content]')).to_contain_text('Variant 2')
        p.locator('[data-exercise-reset]').click()
        expect(p.locator('[data-exercise-content]')).to_contain_text('Variant 1')
        p.goto(base+'learn/diffusion/')
        expect(p.locator('.study-figure svg')).to_be_visible()
        p.locator('[name=study-choice][value="0"]').check()
        p.locator('[data-exercise-check]').click()
        expect(p.locator('[data-exercise-feedback]')).to_contain_text('Correct')
        for width in [360,390,768,1440]:
            p.set_viewport_size({'width':width,'height':900})
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
            if i==0 and width in [360,1440]:
                p.locator('#practice').screenshot(path=f'screenshots/study-practice-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
                p.goto(base+'paths/#course-first-principles')
                p.screenshot(path=f'screenshots/study-course-{width}.png',full_page=True,animations='disabled')
                p.goto(base+'learn/diffusion/')
        p.set_viewport_size({'width':1280,'height':900})
        p.goto(base+'search/?q=First+principles')
        p.get_by_role('link',name='First principles',exact=False).filter(has_text='Learning path').first.click()
        expect(p.locator('#course-first-principles')).to_have_attribute('open','')
        p.goto(base+'reference/#definition-57-45')
        expect(p.locator('#definition-57-45')).to_be_visible()
        # Disabled storage: no crash and no silent persistence.
        disabled=new_test_page()
        disabled.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('disabled')}})")
        disabled.goto(base+'paths/')
        expect(disabled.locator('[data-study-enable]')).to_be_disabled()
        expect(disabled.locator('[data-study-status]')).to_contain_text('unavailable')
        disabled.context.close()
        # Specialist iR/Tafel simulator: live controls, plots, exports, links and both host scopes.
        tp=new_test_page()
        tp.goto(base+'explore/ir-tafel/')
        expect(tp.locator('h1')).to_have_text('Influence of iR Compensation on Tafel Analysis')
        expect(tp.locator('#it-main svg')).to_be_visible()
        assert tp.locator('#it-main svg g[clip-path] polyline').count()==4
        assert [x.text_content() for x in tp.locator('#it-main svg .plot-x-tick').all()]==['0.01','0.1','1','10']
        assert tp.locator('#it-local svg g[clip-path] polyline').count()==3
        assert tp.locator('#it-drop svg g[clip-path] polyline').count()==3
        assert tp.locator('#it-heat svg [data-cell]').count()==676
        tp.locator('#it-f').fill('100')
        expect(tp.locator('#it-insight')).to_contain_text('fitted slope is 35 mV/dec')
        tp.locator('#it-f-slider').focus();tp.keyboard.press('Home')
        expect(tp.locator('#it-f')).to_have_value('0')
        expect(tp.locator('#it-insight')).to_contain_text('0% compensation')
        tp.locator('#it-reset').click()
        expect(tp.locator('#it-f')).to_have_value('90')
        tp.locator('#it-geom-apply').evaluate('el=>el.closest("details").open=true')
        tp.locator('#it-geom-apply').click()
        assert abs(float(tp.locator('#it-A').input_value())-.2827433388230814)<1e-10
        tp.locator('#it-focus').click()
        assert tp.locator('#it-main svg g[clip-path] polyline').count()==3
        tp.locator('#it-main-zoom').click()
        assert float(tp.locator('#it-vx0').input_value())>.01
        tp.locator('#it-main-auto').click()
        assert abs(float(tp.locator('#it-vx0').input_value())-.01)<1e-10
        tp.locator('#it-drop-scale').select_option('linear')
        assert 'log scale' not in tp.locator('#it-drop svg').get_attribute('aria-label')
        tp.locator('#it-drop-scale').select_option('log')
        for mode,term in [('fj','Analytical local'),('ar','Regression-derived'),('jr','Analytical local'),('fr','Regression-derived')]:
            tp.locator('#it-heat-mode').select_option(mode)
            expect(tp.locator('#it-heat-caption')).to_contain_text(term)
        tp.locator('#it-heat svg').focus();tp.keyboard.press('ArrowRight')
        expect(tp.locator('#it-heat-cursor')).to_contain_text('slope error')
        tp.locator('#it-tol-source').select_option('probe')
        tp.locator('#it-probe').fill('1')
        expect(tp.locator('#it-tolerance')).to_contain_text('Minimum compensation')
        tp.locator('#it-hi').fill('0.01')
        expect(tp.locator('#it-status')).to_contain_text('Previous valid plots')
        expect(tp.locator('#it-json')).to_be_disabled()
        tp.locator('#it-reset').click()
        tp.locator('#it-preset').select_option('transition')
        expect(tp.locator('#it-b')).to_have_value('30')
        assert 'intrinsic kinetics remain fixed' in tp.locator('#it-insight').inner_text().lower()
        tp.locator('#it-reset').click()
        tp.locator('#it-focus').click()
        tp.locator('#it-main svg').scroll_into_view_if_needed()
        # Pointer movement on the fit boundary updates the selected interval.
        handle=tp.locator('#it-main [data-it-handle="lo"]')
        box=handle.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
        old=float(tp.locator('#it-lo').input_value())
        tp.mouse.move(x,y);tp.mouse.down();tp.mouse.move(x+18,y,steps=3);tp.mouse.up()
        assert float(tp.locator('#it-lo').input_value())>old
        tp.locator('#it-reset').click()
        tp.locator('#it-focus').click()
        tp.locator('#it-share').click()
        shared=tp.locator('#it-share-url').input_value()
        assert 'f=90' in shared and 'b=35' in shared
        tp.goto(shared)
        expect(tp.locator('#it-f')).to_have_value('90')
        tp.locator('#it-focus').click()
        tp.locator('#it-comparison-csv').scroll_into_view_if_needed()
        with tp.expect_download() as save:tp.locator('#it-comparison-csv').click()
        rows=save.value.path().read_text().splitlines()
        assert len(rows)==9 and 'fitted_slope_mV_dec' in rows[0]
        tp.locator('#it-json').evaluate('el=>el.closest("details").open=true')
        with tp.expect_download() as save:tp.locator('#it-json').click()
        data=json.loads(save.value.path().read_text())
        assert data['origin']=='synthetic' and data['fit']['n']==241 and data['fit']['freeIntercept']
        with tp.expect_download() as save:tp.locator('#it-sim-csv').click()
        assert len(save.value.path().read_text().splitlines())==483
        with tp.expect_download() as save:tp.locator('[data-it-export="main:svg"]').click()
        exported=save.value.path().read_text()
        assert 'Overpotential' in exported and 'data-it-export-legend' in exported and 'Partially compensated' in exported
        with tp.expect_download() as save:tp.locator('[data-it-export="main:png"]').click()
        assert save.value.path().read_bytes()[:8]==b'\x89PNG\r\n\x1a\n'
        Path('screenshots').mkdir(exist_ok=True)
        for width in [360,390,768,1440]:
            tp.set_viewport_size({'width':width,'height':900})
            if width in [360,390]:expect(tp.locator('#it-main svg')).to_have_attribute('viewBox','0 0 340 294')
            if width==1440:expect(tp.locator('#it-main svg')).to_have_attribute('viewBox','0 0 640 320')
            assert tp.evaluate('document.documentElement.scrollWidth <= innerWidth'),('iR/Tafel',width)
            for chart in tp.locator('#it-workspace .it-chart:visible').all():
                assert chart.evaluate("svg=>{const a=svg.querySelector('text[transform]').getBoundingClientRect();return [...svg.querySelectorAll('.plot-y-tick')].every(t=>{const b=t.getBoundingClientRect();return a.right<=b.left+.5||b.right<=a.left+.5||a.bottom<=b.top+.5||b.bottom<=a.top+.5})}"),width
            if i==0 and width in [360,1440]:
                for theme in ['light','dark']:
                    tp.locator('html').evaluate('(el,theme)=>el.dataset.theme=theme',theme)
                    for panel in ['main-panel','local-panel','drop-panel','sensitivity-panel','heat','metrics','cell']:
                        tp.locator('#it-'+panel).screenshot(path=f'screenshots/ir-tafel-{panel}-{theme}-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
        tp.goto(base+'search/?q=ir+compensation+tafel')
        expect(tp.locator('#results a[href*="explore/ir-tafel"]').first).to_be_visible()
        tp.goto(base+'learn/ohmic/')
        assert tp.locator('a[href*="explore/ir-tafel"]').count()>0
        tp.context.close()
        # Integrated research tasks: numerical fits, downloads and verified project restore.
        rp=new_test_page()
        rp.on('dialog',lambda d:d.accept())
        rp.goto(base+'research/')
        rp.locator('#rd-fit-tab').click()
        rp.locator('#rd-fit-example').click()
        expect(rp.locator('#ra-fit-status')).to_contain_text('synthetic example loaded')
        rp.locator('#rd-fit-run').click()
        expect(rp.locator('#ra-fit-status')).to_contain_text('output rows')
        rp.locator('#rd-fit-task').screenshot(path='screenshots/research-fit-first.png',animations='disabled')
        assert rp.locator('#ra-fit-output svg.ra-chart').count()==2, rp.locator('#ra-fit-output').inner_text()
        tafel_id=rp.locator('#rd-dataset-select').input_value()
        with rp.expect_download() as save:rp.locator('#rd-fit-json').click()
        doc=json.loads(save.value.path().read_text())
        assert abs(doc['summary'][0]['value']-60)<1e-7
        expect(rp.locator('#ra-fit-output')).to_contain_text('numerical roundoff')
        assert rp.locator('#ra-fit-output svg.ra-chart').first.locator('[data-trace-kind="line"]').count()==1
        rp.locator('#ra-fit-method').select_option('weightedLinear')
        rp.locator('#rd-fit-example').click()
        expect(rp.locator('#ra-fit-status')).to_contain_text('synthetic example loaded')
        rp.locator('#rd-fit-run').click()
        expect(rp.locator('#ra-fit-status')).to_contain_text('output rows')
        expect(rp.locator('#ra-fit-output')).to_contain_text('Reduced χ²')
        expect(rp.locator('#ra-fit-output')).to_contain_text('independently known response standard uncertainties as absolute weights')
        expect(rp.locator('#ra-fit-output')).to_contain_text('covariance is not rescaled by reduced χ²')
        if i==0:rp.locator('#rd-fit-task').screenshot(path='screenshots/research-weighted-fit.png',animations='disabled')
        rp.locator('#rd-remove-dataset').click()
        rp.locator('#ra-fit-method').select_option('eis')
        rp.locator('#rd-fit-example').click()
        expect(rp.locator('#ra-fit-status')).to_contain_text('synthetic example loaded')
        rp.locator('#rd-fit-run').click()
        expect(rp.locator('#ra-fit-status')).to_contain_text('output rows',timeout=30000)
        assert rp.locator('#ra-fit-output svg.ra-chart').count()==4, rp.locator('#ra-fit-output').inner_text()
        rp.locator('#ra-fit-method').select_option('kk')
        rp.locator('#ra-fit-set-imagSign').select_option('im')
        rp.locator('#rd-fit-run').click()
        expect(rp.locator('#ra-fit-status')).to_contain_text('output rows')
        expect(rp.locator('#ra-fit-output')).to_contain_text('not the complete Schönleber Lin-KK algorithm')
        assert rp.locator('#ra-fit-output svg.ra-chart').count()==2
        rp.locator('#rd-spectra-tab').click()
        rp.locator('#ra-spectra-method').select_option('peaks')
        rp.locator('#rd-spectra-example').click()
        expect(rp.locator('#ra-spectra-status')).to_contain_text('synthetic example loaded')
        rp.locator('#rd-spectra-run').click()
        expect(rp.locator('#ra-spectra-status')).to_contain_text('output rows',timeout=30000)
        assert rp.locator('#ra-spectra-output svg.ra-chart').count()>=2
        if i==0:rp.locator('#rd-spectra-task').screenshot(path='screenshots/research-spectra.png',animations='disabled')
        rp.locator('#rd-stats-tab').click()
        rp.locator('#rd-stats-example').click()
        expect(rp.locator('#ra-stats-status')).to_contain_text('Synthetic independent observations')
        rp.locator('#rd-stats-run').click()
        expect(rp.locator('#ra-stats-output svg.ra-chart').first).to_be_visible()
        if i==0:rp.locator('#rd-stats-task').screenshot(path='screenshots/research-stats.png',animations='disabled')
        rp.locator('#rd-dataset-select').select_option(tafel_id)
        rp.locator('#rd-plot-tab').click()
        rp.locator('#rd-plot-run').click()
        expect(rp.locator('#ra-plot-output svg.ra-chart').first).to_be_visible()
        # Tight offset range must retain distinct numeric ticks; zoom/pan limits must survive project reopen.
        rp.locator('#ra-plot-xmin').evaluate('el=>el.closest("details").open=true')
        rp.locator('#ra-plot-xmin').fill('0.60001')
        rp.locator('#ra-plot-xmax').fill('0.60009')
        rp.locator('#rd-plot-run').click()
        ticks=rp.locator('#ra-plot-output svg.ra-chart .plot-x-tick').all_text_contents()
        assert len(ticks)>=3 and len(set(ticks))==len(ticks),ticks
        rp.locator('#rd-plot-reset').click()
        rp.locator('#rd-plot-zoom').click()
        rp.locator('#rd-plot-right').click()
        saved_bounds=[float(rp.locator('#ra-plot-'+k).input_value()) for k in ['xmin','xmax']]
        assert saved_bounds[1]>saved_bounds[0] and saved_bounds[1]-saved_bounds[0]<0.12
        if i==0:rp.locator('#rd-plot-task').screenshot(path='screenshots/research-plot-audit.png',animations='disabled',style='header {visibility:hidden!important}')
        rp.locator('#rd-stats-tab').click()
        rp.locator('#ra-stats-unit').fill('Independent preparation')
        rp.locator('#ra-stats-row').fill('2')
        rp.locator('#rd-spectra-tab').click()
        rp.locator('#ra-map-label').evaluate('el=>el.closest("details").open=true')
        rp.locator('#ra-map-label').fill('Potential (V)')
        rp.locator('#ra-map-fields [data-map-coordinate]').first.fill('0.42')
        rp.locator('#rd-projects-tab').click()
        rp.locator('#ra-project-title').fill('Phase D browser roundtrip')
        rp.locator('#ra-project-notes').fill('Local synthetic verification <script>no execution</script>')
        rp.locator('#rd-project-save').click()
        expect(rp.locator('#ra-project-status')).to_contain_text('Project saved explicitly')
        if i==0:rp.locator('#rd-projects-task').screenshot(path='screenshots/research-projects.png',animations='disabled')
        with rp.expect_download() as save:rp.locator('#rd-project-export').click()
        project_bytes=save.value.path().read_bytes()
        manifest=json.loads(project_bytes)
        assert len(manifest['datasets'])==4 and manifest['schemaVersion']==1
        assert [manifest['plotSettings'][tafel_id][k] for k in ['xmin','xmax']]==saved_bounds
        rp.reload()
        rp.locator('#rd-projects-tab').click()
        expect(rp.locator('#ra-project-saved option').filter(has_text='Phase D browser roundtrip')).to_have_count(1)
        rp.locator('#ra-project-saved').select_option('Phase D browser roundtrip')
        rp.locator('#rd-project-open').click()
        expect(rp.locator('#ra-project-status')).to_contain_text('Restored 4 verified datasets')
        expect(rp.locator('#rd-dataset-select')).to_have_value(tafel_id)
        rp.locator('#rd-stats-tab').click()
        expect(rp.locator('#ra-stats-unit')).to_have_value('Independent preparation')
        expect(rp.locator('#ra-stats-row')).to_have_value('2')
        expect(rp.locator('#ra-stats-confirm')).not_to_be_checked()
        rp.locator('#rd-spectra-tab').click()
        rp.locator('#ra-map-label').evaluate('el=>el.closest("details").open=true')
        expect(rp.locator('#ra-map-label')).to_have_value('Potential (V)')
        expect(rp.locator('#ra-map-fields [data-map-coordinate]').first).to_have_value('0.42')
        rp.locator('#rd-plot-tab').click()
        assert [float(rp.locator('#ra-plot-'+k).input_value()) for k in ['xmin','xmax']]==saved_bounds
        rp.locator('#rd-plot-run').click()
        expect(rp.locator('#ra-plot-output svg.ra-chart').first).to_be_visible()
        rp.locator('#rd-fit-tab').click()
        rp.locator('#rd-fit-replay').click()
        expect(rp.locator('#ra-fit-status')).to_contain_text('output rows')
        for width in [360,390,768,1440]:
            rp.set_viewport_size({'width':width,'height':900})
            assert rp.evaluate('document.documentElement.scrollWidth <= innerWidth'),('integrated research',width)
            for svg in rp.locator('#ra-fit-output svg.ra-chart').all():
                assert svg.evaluate('''svg=>{const title=svg.querySelector('text[transform]');const a=title.getBoundingClientRect();return [...svg.querySelectorAll('.plot-y-tick')].every(t=>{const b=t.getBoundingClientRect();return a.right<=b.left+.75||a.bottom<=b.top+.75||a.top>=b.bottom-.75})}'''),('research y-axis overlap',width)
            if i==0 and width in [360,1440]:
                for theme in ['light','dark']:
                    rp.locator('html').evaluate('(el,theme)=>el.dataset.theme=theme',theme)
                    rp.locator('#rd-fit-task').screenshot(path=f'screenshots/research-fit-{theme}-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
        rp.locator('#rd-projects-tab').click()
        with rp.expect_download() as save:rp.locator('#rd-project-report').click()
        report=save.value.path().read_text()
        assert '&lt;script&gt;no execution&lt;/script&gt;' in report and '<script>no execution</script>' not in report
        manifest['datasets'][0]['source']['sha256']='bad'
        rp.locator('#ra-project-file').set_input_files({'name':'corrupt.json','mimeType':'application/json','buffer':json.dumps(manifest).encode()})
        expect(rp.locator('#ra-project-status')).to_contain_text('mismatch')
        rp.locator('#ra-project-file').set_input_files({'name':'valid.json','mimeType':'application/json','buffer':project_bytes})
        expect(rp.locator('#ra-project-status')).to_contain_text('Restored 4 verified datasets')
        rp.locator('#rd-project-delete').click()
        expect(rp.locator('#ra-project-status')).to_contain_text('Saved local copy deleted')
        rp.context.close()
        # Isolate real research downloads from the existing regression context.
        dp=new_test_page()
        dp.goto(base+'research/')
        expect(dp.locator('#rd-data')).to_be_visible()
        expect(dp.locator('#rd-legacy')).to_be_hidden()
        dp.locator('#rd-demo').click()
        expect(dp.locator('#rd-origin')).to_be_disabled()
        expect(dp.locator('#rd-origin')).to_have_value('synthetic')
        expect(dp.locator('#rd-columns [data-column]')).to_have_count(3)
        dp.locator('#rd-confirm').click()
        expect(dp.locator('#rd-active')).to_contain_text('Synthetic teaching data')
        expect(dp.locator('#rd-plot svg')).to_have_count(1)
        dp.locator('#rd-offset').fill('-0.001')
        dp.locator('#rd-op-preview').click()
        expect(dp.locator('#rd-plot')).to_contain_text('Preview — not applied')
        assert dp.locator('#rd-plot svg polyline').count()==2
        dp.locator('#rd-apply').click()
        expect(dp.locator('#rd-active')).to_contain_text('1 applied operations')
        dp.locator('#rd-undo').click()
        expect(dp.locator('#rd-active')).to_contain_text('0 applied operations')
        dp.locator('#rd-redo').click()
        expect(dp.locator('#rd-active')).to_contain_text('1 applied operations')
        dp.locator('#rd-operation').select_option('normalizeArea')
        dp.locator('#rd-area').fill('0.2')
        dp.locator('#rd-basis').select_option('geometric')
        dp.locator('#rd-op-preview').click()
        expect(dp.locator('#rd-plot')).to_contain_text('Different dimensions')
        expect(dp.locator('#rd-plot svg')).to_have_count(2)
        dp.locator('#rd-apply').click()
        expect(dp.locator('#rd-active')).to_contain_text('2 applied operations')
        expect(dp.locator('#rd-op-preview')).to_be_disabled()
        expect(dp.locator('#rd-import-form')).to_be_hidden()
        Path('screenshots').mkdir(exist_ok=True)
        for width in [360,390,768,1440]:
            dp.set_viewport_size({'width':width,'height':900})
            assert dp.evaluate('document.documentElement.scrollWidth <= innerWidth'),('research process',width)
            if width in [360,390]:
                expect(dp.locator('#rd-plot svg').first).to_have_attribute('viewBox','0 0 340 270')
            if width==1440:expect(dp.locator('#rd-plot svg').first).to_have_attribute('viewBox','0 0 600 260')
            for chart in dp.locator('#rd-plot svg').all():
                assert chart.evaluate("svg=>{const a=svg.querySelector('text[transform]').getBoundingClientRect();return [...svg.querySelectorAll('.plot-y-tick')].every(t=>{const b=t.getBoundingClientRect();return a.right<=b.left+.5||b.right<=a.left+.5||a.bottom<=b.top+.5||b.bottom<=a.top+.5})}"),width
            if i==0 and width in [360,1440]:
                for theme in ['light','dark']:
                    dp.locator('html').evaluate('(el,theme)=>el.dataset.theme=theme',theme)
                    dp.locator('#rd-processing').screenshot(path=f'screenshots/research-process-{theme}-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
        with dp.expect_download() as save:dp.locator('#rd-csv-export').click()
        csv=save.value.path().read_text()
        assert 'c2_currentDensity_A/cm²_geometric' in csv and abs(float(csv.splitlines()[1].split(',')[-1])+.005)<1e-12
        with dp.expect_download() as save:dp.locator('#rd-recipe-export').click()
        rec=json.loads(save.value.path().read_text())
        assert rec['source']['origin']=='synthetic' and len(rec['recipe'])==2 and len(rec['source']['sha256'])==64
        with dp.expect_download() as save:dp.locator('#rd-svg').click()
        assert '<svg' in save.value.path().read_text() and 'Current density' in save.value.path().read_text()
        dp.locator('#rd-legacy-tab').click()
        expect(dp.locator('#advanced-analysis')).to_be_visible()
        dp.locator('#rd-data-tab').click()
        expect(dp.locator('#rd-active')).to_contain_text('2 applied operations')
        source='\ufefft;E;I\r\n0;0,1;-2,0\r\n1;0,2;\r\n2;0,1;-4,0\r\n'.encode('utf-8')
        dp.locator('#rd-new-import').click()
        dp.locator('#rd-file').set_input_files({'name':'test.csv','mimeType':'text/csv','buffer':source})
        expect(dp.locator('#rd-import-status')).to_contain_text('bytes. Choose origin')
        assert all(dp.locator('#rd-'+field).input_value()=='' for field in ['sample','reference','conditions'])
        assert dp.locator('#rd-paste-panel').get_attribute('open') is None
        expect(dp.locator('#rd-origin')).to_be_enabled()
        dp.locator('#rd-origin').select_option('experimental')
        dp.locator('#rd-delimiter').select_option(';')
        dp.locator('#rd-decimal').select_option(',')
        dp.locator('#rd-preview').click()
        for col,role,unit in [(0,'time','s'),(1,'potential','V'),(2,'current','mA')]:
            row=dp.locator(f'#rd-columns [data-column="{col}"]')
            row.locator('[data-role]').select_option(role)
            row.locator('[data-unit]').select_option(unit)
        for width in [360,390,768,1440]:
            dp.set_viewport_size({'width':width,'height':900})
            assert dp.evaluate('document.documentElement.scrollWidth <= innerWidth'),('research mapping',width)
            if i==0 and width in [360,1440]:
                dp.locator('html').evaluate("el=>el.dataset.theme='light'")
                dp.locator('#rd-data > section').first.screenshot(path=f'screenshots/research-import-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
        dp.locator('#rd-confirm').click()
        expect(dp.locator('#rd-active')).to_contain_text('Experimental data')
        expect(dp.locator('#rd-plot')).to_contain_text('1 missing pairs')
        assert dp.locator('#rd-plot svg g[clip-path] polyline').count()==0
        assert dp.locator('#rd-plot svg g[clip-path] circle').count()==2
        with dp.expect_download() as save:dp.locator('#rd-raw-export').click()
        assert save.value.path().read_bytes()==source
        dp.locator('#rd-clear').click()
        expect(dp.locator('#rd-processing')).to_be_visible()
        expect(dp.locator('#rd-import-status')).to_contain_text('Active dataset and processing recipe retained')
        dp.context.close()
        for width in [360,390,768,1440]:
            p.set_viewport_size({'width':width,'height':900})
            for route in ['','rights/','surface-explorer/','mechanism-library/','advanced-lab/','comparison/','materials/','materials/pd/','characterization/','characterization/atr-seiras/','knowledge-map/','virtual-lab/','research/','audit/','learn/cpe-method/','learn/warburg-method/','learn/xrd/','learn/orr-balance/','learn/oer/','learn/her/','learn/quinone-redox/','learn/urea-oxidation/','explore/finite-diffusion-block/','explore/','paths/','learn/potential/','explore/rrde/','explore/oer-che/','reference/','lab/','analyze/','reactions/']:
                p.goto(base+route)
                assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),(route,width,p.evaluate('Array.from(document.querySelectorAll("main *")).filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,8).map(e=>[e.tagName,e.className?.baseVal||e.className,e.getBoundingClientRect().right])'))
            if width in (360,1440) and i==0:
                p.goto(base)
                Path('screenshots').mkdir(exist_ok=True)
                p.screenshot(path=f'screenshots/home-{width}.png',full_page=True)
                p.locator('html').evaluate("el=>el.dataset.theme='dark'")
                assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
                low_contrast=p.evaluate("""()=>{
                  const lum=color=>{const rgb=color.match(/[0-9.]+/g).slice(0,3).map(v=>{const x=Number(v)/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;});return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];};
                  return [...document.querySelectorAll('.hero-topic-link,.home-entry,.home-model-card,.reaction-card,.hero-secondary')].flatMap(card=>{
                    const bg=lum(getComputedStyle(card).backgroundColor);
                    return [card,...card.querySelectorAll('strong,p,small,.hero-topic-text>span')].map(el=>{const fg=lum(getComputedStyle(el).color);return {text:el.textContent.trim().slice(0,80),ratio:(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)};}).filter(x=>x.ratio<4.5);
                  });
                }""")
                assert not low_contrast,('homepage dark theme contrast immediately after switch',width,low_contrast)
                p.screenshot(path=f'screenshots/home-dark-{width}.png',full_page=True,animations='disabled')
                assert p.locator('.hero-topic-link').count()==4
                assert p.locator('.hero-topic-panel').is_visible()
                p.locator('html').evaluate("el=>el.dataset.theme='light'")
            if width<700:
                p.locator('#menu').click();assert p.locator('#side').is_visible()
        p.goto(base)
        assert p.locator('.home-entry').count()==4
        assert p.locator('.home-metric').count()==5
        assert p.locator('.hero-topic-link').count()==4
        assert p.locator('.hero-topic-panel').is_visible()
        assert p.locator('.hero-copy').evaluate("el=>getComputedStyle(el).display")=='block'
        assert p.locator('[data-hero-preview]').count()==0
        assert p.locator('.hero-kicker-line').count()==0
        nav=p.locator('nav[aria-label="Main navigation"]')
        assert nav.locator('.nav-group').count()==4
        for label in ['Home','Learn','Reactions','Interactive workbench','Lab protocols','Virtual lab','Analyze','Research','Reference','Molecular mechanisms','Characterization','Surface explorer']:
            assert label in nav.locator('.navlink').all_text_contents(),label
        assert nav.locator('.navlink:not(:has(.atlas-icon))').count()==0
        assert nav.locator('.nav-group[open]').count()==1
        home_size=p.locator('.reaction-top small').first.evaluate("el=>getComputedStyle(el).fontSize")
        p.goto(base+'reactions/')
        assert p.locator('.reaction-top small').first.evaluate("el=>getComputedStyle(el).fontSize")==home_size
        p.locator('[data-category="carbon"]').click()
        assert p.locator('#reaction-catalog .reaction-card:visible').count()==5
        p.locator('[data-category="all"]').click()
        assert p.locator('#reaction-catalog .reaction-card:visible').count()==20
        p.goto(base+'lab/')
        assert p.locator('.protocol-group').count()==6
        assert p.locator('.protocol-card:visible').count()==0
        p.locator('.protocol-group summary').first.click()
        assert p.locator('.protocol-card:visible').count()>0
        p.locator('#protocol-search').fill('Three-electrode CV')
        assert p.locator('.protocol-card:visible').count()==1
        p.locator('#protocol-search').fill('')
        p.goto(base+'lab/#protocol-0')
        expect(p.locator('#protocol-0')).to_be_visible()
        expect(p.locator('#protocol-0')).to_have_attribute('open','')
        expect(p.locator('#protocol-0').locator('..').locator('..')).to_have_attribute('open','')
        p.goto(base+'characterization/')
        p.locator('[data-category="xray"]').click()
        assert p.locator('#method-catalog .method-card:visible').count()==3
        p.locator('[data-category="all"]').click()
        assert p.locator('#method-catalog .method-card:visible').count()==15
        p.goto(base+'reference/')
        p.locator('.catalog-index summary').first.click()
        p.locator('[data-simple-filter="glossary-index"]').fill('zz-no-match-zz')
        assert p.locator('.glossary-entry:visible').count()==0
        p.locator('[data-simple-filter="glossary-index"]').fill('')
        assert p.locator('.glossary-entry:visible').count()>0
        p.goto(base+'explore/')
        assert p.locator('.catalog-index').count()>6
        p.goto(base+'virtual-lab/')
        assert p.locator('#ws-experiment optgroup').count()==5
        assert p.locator('#ws-experiment option').count()==19
        assert not any(t.startswith(('C1 ·','C2 ·','C3.','C4.','C5.','C6 ·')) for t in p.locator('#ws-experiment option').all_text_contents())
        if i==0:
            for width in [360,1440]:
                p.set_viewport_size({'width':width,'height':900})
                for route,selector in [('lab/','.protocol-catalog'),('characterization/','#method-catalog'),('reactions/','#reaction-catalog'),('virtual-lab/','#virtual-workspace')]:
                    p.goto(base+route)
                    p.locator('html').evaluate("el=>el.dataset.theme='light'")
                    if route=='lab/':p.locator('.protocol-group summary').first.click()
                    p.locator(selector).screenshot(path=f'screenshots/discovery-{route.strip("/")}-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
            p.set_viewport_size({'width':1440,'height':900})
        p.goto(base)
        p.locator('.hero-topic-link').first.click()
        assert p.url.endswith('/learn/potential/')
        p.locator('.brand').click()
        p.locator('.home-entry').nth(2).click();expect(p.locator('h1')).to_have_text('Virtual electrochemical laboratory')
        p.locator('.brand').click()
        p.locator('.home-entry').nth(3).click();expect(p.locator('h1')).to_have_text('Advanced experimental data analysis')
        p.goto(base);p.keyboard.press('Tab');assert p.locator('.skip').evaluate('e=>e===document.activeElement')
        p.keyboard.press('Enter');assert p.locator('main').evaluate('e=>e===document.activeElement')
        p.locator('#theme').click();assert p.locator('html').get_attribute('data-theme') in ('light','dark')
        p.locator('input[name=q]').fill('RRDE');p.locator('.search button').click()
        assert p.locator('#results .row').count()>0
        p.goto(base+'surface-explorer/');p.locator('#adv-facet').select_option('110');assert 'atoms/nm²' in p.locator('#adv-surface-summary').inner_text()
        p.locator('#adv-structure').select_option('BCC');p.locator('#adv-facet').select_option('110')
        assert '8/6' in p.locator('#adv-surface-summary').inner_text()
        p.locator('#adv-structure').select_option('HCP')
        assert p.locator('#adv-facet').input_value()=='0001'
        assert '12/9' in p.locator('#adv-surface-summary').inner_text()
        p.locator('#adv-depth').select_option('3');p.locator('#adv-tilt').fill('65')
        assert p.locator('#adv-surface-view svg circle').count()>10
        p.locator('#adv-structure').select_option('FCC');p.locator('#adv-facet').select_option('110')
        p.goto(base+'mechanism-library/');p.locator('#adv-ads').select_option('dissociative');assert 'Separated O atoms' in p.locator('#adv-ads-view').inner_text()
        p.goto(base+'advanced-lab/')
        for kind in ['surface','nucleation','deposition','eqcm','xps','ir','xrd','doubleStep','cpeWarburg']:
            p.locator('#adv-experiment').select_option(kind);assert p.locator('#adv-output .plot').is_visible(),kind
        p.goto(base+'comparison/');p.locator('#adv-kind').select_option('reaction');assert p.locator('#adv-comparison article').count()==2;assert p.locator('#adv-comparison [role=math]').count()==6;assert 'O₂ + 4H⁺ + 4e⁻ → 2H₂O' in p.locator('#adv-comparison').inner_text()
        for kind,count in [('material',13),('reaction',20),('method',15)]:
            p.locator('#adv-kind').select_option(kind)
            assert p.locator('#adv-left option').count()==count and p.locator('#adv-right option').count()==count
            ids=p.locator('#adv-left option').evaluate_all('(xs)=>xs.map(x=>x.value)')
            for entry in ids:
                p.locator('#adv-left').select_option(entry)
                card=p.locator('#adv-comparison article').first
                assert card.get_attribute('data-comparison-id')==entry and card.locator(':scope > h2').inner_text()
            p.locator('#adv-right').select_option(ids[-1])
            assert 'same entry' in p.locator('#adv-compare-status').inner_text()
        p.locator('#adv-kind').select_option('method')
        p.locator('#adv-left').select_option('xps');p.locator('#adv-right').select_option('xas')
        assert p.locator('#adv-comparison math').count()==2
        for width in [360,390,768,1440]:
            p.set_viewport_size({'width':width,'height':900})
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),('comparison',width)
            if i==0 and width in (360,1440):
                p.screenshot(path=f'screenshots/comparison-{width}.png',full_page=True)
        p.goto(base+'learn/rotation/')
        p.get_by_role('link',name='Explore this concept in the knowledge map').click()
        expect(p.locator('#lib-map-select')).to_have_value('rotation')
        assert p.locator('#kg-open-resource').evaluate('a=>new URL(a.href).pathname').endswith('/learn/rotation/')
        assert p.locator('#kg-share').evaluate('a=>new URL(a.href).searchParams.get("focus")')=='rotation'
        for width in [360,390,768,1440]:
            p.set_viewport_size({'width':width,'height':900})
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),('knowledge-map',width)
        p.locator('#kg-type').select_option('equation')
        expect(p.locator('#kg-status')).to_contain_text('relationships displayed')
        p.locator('#kg-reset').click()
        if i==0:
            for width in (360,1440):
                p.set_viewport_size({'width':width,'height':900})
                p.screenshot(path=f'screenshots/knowledge-map-{width}.png',full_page=True)
        p.goto(base+'knowledge-map/?focus=ohmic')
        p.locator('#kg-type').select_option('model')
        expect(p.locator('#kg-status')).to_contain_text('relationships displayed')
        assert p.locator('.kg-node').count()>0
        assert p.locator('.kg-node').filter(has_text='Influence of iR Compensation on Tafel Analysis').count()>0
        p.locator('#kg-query').fill('Nernst')
        assert p.locator('#lib-map-select option[value="equation:nernst"]').count()==1
        p.locator('#lib-map-select').select_option('equation:nernst')
        p.locator('#kg-reset').click()
        p.locator('#kg-open-resource').click()
        expect(p.locator('#equation-nernst')).to_have_attribute('open','')
        p.goto(base+'knowledge-map/?focus=experiment%3Acv')
        p.locator('#kg-open-resource').click()
        expect(p.locator('#ws-experiment')).to_have_value('cv')
        p.goto(base+'virtual-lab/?experiment=not-real')
        assert p.locator('#ws-experiment').input_value()=='cv'
        p.goto(base+'knowledge-map/?focus=advanced%3Axps')
        p.locator('#kg-open-resource').click()
        expect(p.locator('#adv-experiment')).to_have_value('xps')
        p.goto(base+'knowledge-map/?focus=analysis%3Aeis')
        p.locator('#kg-open-resource').click()
        expect(p.locator('#ws-mode')).to_have_value('eis')
        expect(p.locator('#rd-legacy-tab')).to_have_attribute('aria-pressed','true')
        expect(p.locator('#ws-raw')).to_be_visible()
        for suffix in ['', '?analysis=not-a-mode']:
            p.goto(base+'research/'+suffix)
            expect(p.locator('#rd-data-tab')).to_have_attribute('aria-pressed','true')
            expect(p.locator('#ws-raw')).to_be_hidden()
        p.goto(base+'knowledge-map/?focus=source%3Asource-0')
        p.locator('#kg-open-resource').click()
        expect(p.locator('#source-0')).to_be_visible()
        p.goto(base+'knowledge-map/?focus=not-a-lesson')
        assert p.locator('#lib-map-select').input_value()=='interface'
        # Staged experimental cases reuse canonical analyzers, export immutable synthetic data.
        for lesson in ['cv-method','tafel-method','diffusion']:
            p.goto(base+'learn/'+lesson+'/#experimental-case')
            case=p.locator('[data-ec-case]')
            expect(case).to_be_visible()
            expect(case.locator('[data-ec-control]')).to_be_hidden()
            expect(case.locator('[data-ec-results] .ec-case-result')).to_have_count(1)
            case.locator('[data-ec-check="decision"]').click()
            expect(case.locator('[data-ec-question="decision"] [data-ec-feedback]')).to_contain_text('Select an interpretation')
            case.locator('[data-ec-question="decision"] input').first.check()
            case.locator('[data-ec-check="decision"]').click()
            assert case.locator('[data-ec-question="decision"] [data-ec-feedback]').inner_text()
            case.locator('[data-ec-reveal]').click()
            expect(case.locator('[data-ec-control]')).to_be_visible()
            expect(case.locator('[data-ec-results] .ec-case-result')).to_have_count(2)
            assert case.locator('[role=alert]').count()==0
            assert case.locator('[data-ec-results]').inner_text().find('Derived trace')>=0
            if lesson!='cv-method':
                case.locator('[data-ec-window]').select_option(index=1)
                expect(case.locator('[data-ec-status]')).to_contain_text('Original data are unchanged')
            case.locator('[data-ec-question="assessment"] input').last.check()
            case.locator('[data-ec-check="assessment"]').click()
            assert case.locator('[data-ec-question="assessment"] [data-ec-feedback]').inner_text()
            case.get_by_text('Export and reproduce in Research',exact=True).click()
            with p.expect_download() as save:
                case.locator('[data-ec-export="derived"]').click()
            assert save.value.suggested_filename.startswith('atlas-synthetic-') and save.value.suggested_filename.endswith('.csv')
            exported=Path(save.value.path()).read_text()
            assert len(exported.splitlines())>3
            # Reproduce the displayed result in the canonical Research analyzer.
            # Exact inclusive bounds must retain every selected endpoint.
            result=case.locator('.ec-case-result').last
            expected=result.locator('[data-ec-summary]').inner_text()
            result.get_by_text('Analysis settings and CSV columns',exact=True).click()
            settings={el.get_attribute('data-ec-setting'):el.inner_text() for el in result.locator('[data-ec-setting]').all()}
            assert settings and 'lo' in settings and 'hi' in settings
            mode={'cv-method':'cv','tafel-method':'tafel','diffusion':'chrono'}[lesson]
            # Use the suite helper: browser.new_page owns a single-page context.
            replay=new_test_page()
            try:
                replay.goto(base+'research/?analysis='+mode)
                expect(replay.locator('#ws-mode')).to_have_value(mode)
                expect(replay.locator('#rd-legacy-tab')).to_have_attribute('aria-pressed','true')
                expect(replay.locator('#ws-raw')).to_be_visible()
                replay.locator('#ws-raw').fill(exported)
                replay.locator('#ws-header').check()
                for key,value in settings.items():
                    replay.locator('#ws-analysis-fields [name="'+key+'"]').fill(value)
                replay.locator('#ws-analyze').click()
                expect(replay.locator('#ws-analysis-output > p > strong').first).to_have_text(expected)
                expect(replay.locator('#ws-export')).to_be_enabled()
            finally:
                replay.context.close()
            for width in [360,390,768,1440]:
                p.set_viewport_size({'width':width,'height':900})
                assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),('experimental case',lesson,width)
                if i==0 and width in [360,1440]:
                    p.locator('html').evaluate("el=>el.dataset.theme='light'")
                    case.locator('[data-ec-results]').screenshot(path=f'screenshots/experimental-{lesson}-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
            case.locator('[data-ec-reset]').click()
            expect(case.locator('[data-ec-control]')).to_be_hidden()
            expect(case.locator('[data-ec-results] .ec-case-result')).to_have_count(1)
            expect(case.locator('[data-ec-question="decision"] input:checked')).to_have_count(0)
            p.set_viewport_size({'width':1440,'height':900})
        p.goto(base+'knowledge-map/?focus=case%3Atransient-blank-controls')
        p.locator('#kg-open-resource').click()
        expect(p.locator('#experimental-case')).to_be_visible()
        # Four additional cases: independent comparisons and case-only reductions.
        for lesson in ['impedance','double-layer-charging','reference-scale','faradaic']:
            p.goto(base+'learn/'+lesson+'/#experimental-case')
            case=p.locator('[data-ec-case]')
            expect(case.locator('[data-ec-control]')).to_be_hidden()
            expect(case.locator('.ec-case-result')).to_have_count(1)
            case.locator('[data-ec-question="decision"] input').nth(1).check()
            case.locator('[data-ec-check="decision"]').click()
            assert case.locator('[data-ec-question="decision"] [data-ec-feedback]').inner_text()
            case.locator('[data-ec-reveal]').click()
            expect(case.locator('.ec-case-result')).to_have_count(2)
            expect(case.locator('[data-ec-control]')).to_be_visible()
            assert case.locator('[role=alert]').count()==0
            result=case.locator('.ec-case-result').last
            expected=result.locator('[data-ec-summary]').inner_text()
            assert expected
            if lesson=='impedance':
                expect(result).to_contain_text('Independent repeat spectrum')
                expect(result).to_contain_text('Rct 150')
                expect(case.locator('[data-ec-plot]')).to_contain_text('Equal impedance scale')
                if i==0:
                    for width in [360,1440]:
                        p.set_viewport_size({'width':width,'height':900})
                        case.locator('[data-ec-plot]').screenshot(path=f'screenshots/nyquist-case-equal-scale-{width}.png',animations='disabled')
                    p.set_viewport_size({'width':1440,'height':900})
            elif lesson=='double-layer-charging':
                expect(result).to_contain_text('A: 20 µF/cm²')
                expect(result).to_contain_text('B: 40 µF/cm²')
                case.locator('[data-ec-window]').select_option('high')
                expect(result).to_contain_text('B: 40 µF/cm²')
            elif lesson=='faradaic':
                expect(result).to_contain_text('80 ± 3.67 percentage points')
            case.locator('[data-ec-question="assessment"] input').first.check()
            case.locator('[data-ec-check="assessment"]').click()
            assert case.locator('[data-ec-question="assessment"] [data-ec-feedback]').inner_text()
            case.get_by_text('Export and reproduce',exact=False).first.click()
            with p.expect_download() as save:
                case.locator('[data-ec-export="derived"]').click()
            exported=Path(save.value.path()).read_text()
            assert len(exported.splitlines())>3
            if lesson in ['impedance','reference-scale']:
                expected=result.locator('[data-ec-summary]').inner_text()
                result.get_by_text('Analysis settings and CSV columns',exact=True).click()
                settings={el.get_attribute('data-ec-setting'):el.inner_text() for el in result.locator('[data-ec-setting]').all()}
                mode={'impedance':'eis','reference-scale':'cv'}[lesson]
                replay=new_test_page()
                try:
                    replay.goto(base+'research/?analysis='+mode)
                    expect(replay.locator('#ws-mode')).to_have_value(mode)
                    expect(replay.locator('#ws-raw')).to_be_visible()
                    replay.locator('#ws-raw').fill(exported)
                    replay.locator('#ws-header').check()
                    for key,value in settings.items():
                        replay.locator('#ws-analysis-fields [name="'+key+'"]').fill(value)
                    replay.locator('#ws-analyze').click()
                    expect(replay.locator('#ws-analysis-output > p > strong').first).to_have_text(expected)
                finally:
                    replay.context.close()
            elif lesson=='double-layer-charging':
                assert 'A_forward_uA_cm2' in exported.splitlines()[0]
            else:
                assert 'recovery_adjusted_product_mol' in exported.splitlines()[0]
            for width in [360,390,768,1440]:
                p.set_viewport_size({'width':width,'height':900})
                assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),('additional case',lesson,width)
                if i==0 and width in [360,1440]:
                    p.locator('html').evaluate("el=>el.dataset.theme='light'")
                    case.locator('[data-ec-results]').screenshot(path=f'screenshots/experimental-{lesson}-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
            case.locator('[data-ec-reset]').click()
            expect(case.locator('[data-ec-control]')).to_be_hidden()
            expect(case.locator('.ec-case-result')).to_have_count(1)
            p.set_viewport_size({'width':1440,'height':900})
        # Ten deep foundational lessons reuse canonical routes and model controls.
        for lesson in ['electron-balance','cell','electrochemical-potential','potential','reference-scale','interface','ohmic','exchange','diffusion','cv-method']:
            p.goto(base+'learn/'+lesson+'/')
            assert p.locator('[data-foundation-lesson]').get_attribute('data-foundation-lesson')==lesson
            for section in ['objectives','intuition','derivation','domain','guided-investigation','interpretation','misconceptions','assessment','references']:
                assert p.locator('#'+section).count()==1,(lesson,section)
            assert p.locator('[data-foundation-load]').count()==2
            p.locator('[data-foundation-load]').first.click()
            expect(p.locator('[data-foundation-status]')).to_contain_text('loaded into the embedded model')
            assert p.locator('#model .readout strong').is_visible()
            p.locator('[data-foundation-load]').last.click()
            expect(p.locator('[data-foundation-status]')).to_contain_text('loaded into the embedded model')
            assert p.locator('#model [role=alert]').count()==0
            figure=p.locator('[data-foundation-visual]')
            expect(figure).to_be_visible()
            assert figure.get_attribute('data-foundation-visual')==lesson
            assert 'Illustration unavailable' not in figure.inner_text(),lesson
            assert 'NaN' not in figure.inner_html() and 'Infinity' not in figure.inner_html(),lesson
            for width in [360,390,768,1440]:
                p.set_viewport_size({'width':width,'height':900})
                assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),('physical illustration',lesson,width)
                if i==0 and width in [360,1440] and lesson in ['cell','exchange','interface','diffusion','cv-method']:
                    p.locator('html').evaluate("el=>el.dataset.theme='light'")
                    figure.screenshot(path=f'screenshots/physical-{lesson}-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
                    if lesson=='cv-method':
                        p.locator('html').evaluate("el=>el.dataset.theme='dark'")
                        figure.screenshot(path=f'screenshots/physical-cv-dark-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
            p.set_viewport_size({'width':1440,'height':900})
        p.goto(base+'learn/cv-method/')
        assert p.locator('.fv-cv-grid > .fv-cv-item').count()==2
        for item in p.locator('.fv-cv-grid > .fv-cv-item').all():
            assert item.locator('svg').count()==1 and item.locator('.fv-legend').count()==1
        scrub=p.locator('[data-fv-scrub]')
        scrub.focus();p.keyboard.press('End')
        expect(scrub).to_have_value('800')
        expect(p.locator('[data-fv-cursor-status]')).to_contain_text('End of return sweep')
        before=p.locator('#model .readout strong').inner_text()
        p.keyboard.press('Home')
        expect(scrub).to_have_value('0')
        expect(p.locator('[data-fv-cursor-status]')).to_contain_text('Initial state')
        assert p.locator('#model .readout strong').inner_text()==before
        p.locator('#reset').click()
        expect(p.locator('[data-fv-scrub]')).to_have_value('200')
        p.goto(base+'learn/exchange/')
        p.locator('#model [name=eta]').fill('0')
        expect(p.locator('[data-foundation-visual]')).to_contain_text('Net current')
        assert '0 mA/cm²' in p.locator('[data-foundation-visual]').inner_text()
        p.locator('#model [name=j0]').fill('')
        expect(p.locator('[data-foundation-visual]')).to_contain_text('Correct the model parameters')
        expect(p.locator('#model [role=alert]')).to_be_visible()
        p.locator('#reset').click()
        expect(p.locator('[data-foundation-visual] svg')).to_be_visible()
        p.goto(base+'learn/diffusion/')
        picker=p.locator('#article-model-picker')
        other=picker.locator('option').nth(1).get_attribute('value')
        picker.select_option(other)
        assert p.locator('[data-foundation-visual]').count()==0
        expect(p.locator('#model .readout strong')).to_be_visible()
        picker.select_option('cottrell')
        expect(p.locator('[data-foundation-visual] svg')).to_be_visible()
        p.goto(base+'learn/diffusion/')
        p.locator('[data-foundation-load="early"]').click()
        expect(p.locator('#model [name=t]')).to_have_value('1')
        assert p.locator('#compare,#clear-baseline').count()==0
        p.locator('[data-foundation-load="later"]').click()
        expect(p.locator('#model [name=t]')).to_have_value('4')
        assert p.locator('#compare,#clear-baseline').count()==0
        for width in [360,390,768,1440]:
            p.set_viewport_size({'width':width,'height':900})
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),('foundation lesson',width)
            if i==0 and width in [360,1440]:
                p.locator('html').evaluate("el=>el.dataset.theme='light'")
                p.locator('#guided-investigation').screenshot(path=f'screenshots/foundation-investigation-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
                p.locator('#derivation').screenshot(path=f'screenshots/foundation-derivation-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
                p.locator('html').evaluate("el=>el.dataset.theme='dark'")
                p.locator('#guided-investigation').screenshot(path=f'screenshots/foundation-investigation-dark-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
        p.goto(base+'learn/reference-scale/#derivation')
        expect(p.locator('#derivation')).to_be_visible()
        p.set_viewport_size({'width':1440,'height':900})
        p.goto(base+'materials/');assert p.locator('.material-grid .lib-card').count()==13
        p.goto(base+'materials/pd/');assert 'octahedral' in p.locator('main').inner_text()
        p.goto(base+'characterization/');assert p.locator('.lib-grid .lib-card').count()==15
        methods=['atr-seiras','irras','pm-irras','raman','sers','uvvis','xps','xas','xrd','afm','ec-stm','seccm','eqcm','dems','icp-ms']
        for width in (360,1440):
            p.set_viewport_size({'width':width,'height':900})
            for method in methods:
                p.goto(base+'characterization/'+method+'/')
                assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),(method,width)
                fig=p.locator('.lib-instrument');assert fig.count()==1 and fig.is_visible(),method
                assert fig.get_attribute('aria-label'),method
                assert fig.evaluate("svg=>Array.from(svg.querySelectorAll('path')).every(p=>!/(NaN|Infinity|undefined)/.test(p.getAttribute('d')||''))"),method
                assert fig.evaluate("svg=>Array.from(svg.querySelectorAll('text')).every(t=>{const b=t.getBBox(),v=svg.viewBox.baseVal;return b.x>=v.x-1&&b.y>=v.y-1&&b.x+b.width<=v.x+v.width+1&&b.y+b.height<=v.y+v.height+1})"),('SVG label bounds',method,width)
                if i==0:
                    Path('screenshots').mkdir(exist_ok=True)
                    fig.screenshot(path=f'screenshots/characterization-{method}-{width}.png')
                    if width==360:
                        theme=p.locator('html').get_attribute('data-theme')
                        p.locator('html').evaluate("el=>el.dataset.theme='dark'")
                        assert fig.evaluate("el=>getComputedStyle(el).color")=='rgb(23, 46, 41)',method
                        fig.screenshot(path=f'screenshots/characterization-{method}-dark-{width}.png')
                        p.locator('html').evaluate("(el,theme)=>{if(theme===null)el.removeAttribute('data-theme');else el.setAttribute('data-theme',theme)}",theme)
        p.goto(base+'characterization/atr-seiras/');assert p.locator('math mfrac').count()>=1
        p.locator('.figure-expand').first.click();assert p.locator('.figure-expanded').count()==1
        p.keyboard.press('Escape');assert p.locator('.figure-expanded').count()==0
        p.goto(base+'characterization/seccm/');assert 'Localized electrolyte contact' in p.locator('main').inner_text()
        p.goto(base+'knowledge-map/');p.locator('#lib-map-select').select_option('rotation');assert p.locator('.lib-map-center h2').inner_text()
        p.goto(base+'analyze/');p.locator('#lib-issue').select_option('eis');p.locator('#lib-checks input').first.check();assert '1 of 3' in p.locator('#lib-check-status').inner_text()
        p.goto(base+'explore/ionic-strength/');p.locator('.plot-tools summary').first.click()
        p.locator('[data-do=zoom]').first.click();assert p.locator('.plot').first.is_visible()
        p.locator('[data-do=right]').first.click();assert p.locator('.plot').first.is_visible()
        p.locator('[data-do=reset]').first.click()
        with p.expect_download() as save:p.locator('[data-do=svg]').first.click()
        assert save.value.suggested_filename=='atlas-plot.svg'
        p.goto(base+'explore/eis/')
        import csv as csv_module
        with p.expect_download() as save:p.locator('#csv').click()
        with open(save.value.path(),encoding='utf-8',newline='') as exported:
            rows=list(csv_module.DictReader(exported))
        assert len(rows)==65 and all(float(r['frequency_Hz'])>0 for r in rows)
        assert all(float(r['imag_ohm'])<=0 for r in rows)
        assert float(rows[0]['frequency_Hz'])<float(rows[-1]['frequency_Hz'])
        p.goto(base+'learn/orr-balance/');p.locator('.check summary').first.click();assert p.locator('.check p').first.is_visible()
        p.goto(base+'learn/xrd/');assert p.locator('.science-figure svg').first.get_attribute('viewBox')=='0 0 640 290'
        p.locator('.brand').click();expect(p.locator('h1')).to_have_text('ElectroChem Atlas')
        p.goto(base+'learn/cpe-method/');assert 'constant-phase element' in p.locator('.fig-title').first.inner_text()
        p.goto(base+'learn/warburg-method/');assert 'diffusion impedance' in p.locator('.fig-title').first.inner_text()
        p.goto(base+'reactions/');assert p.locator('.all-reactions .reaction-card').count()==20
        for width in [360,390,768,1440]:
            p.set_viewport_size({'width':width,'height':900})
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
            assert p.locator('.all-reactions .reaction-top small').first.evaluate("el=>parseFloat(getComputedStyle(el).fontSize)")>=17
            assert p.locator('.all-reactions .reaction-card').count()==20
            if i==0 and width in [360,1440]:
                p.locator('html').evaluate("el=>el.dataset.theme='light'")
                p.locator('.all-reactions').screenshot(path=f'screenshots/reaction-typography-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
        p.goto(base+'lab/')
        # The search input and live status also have protocol-* IDs, but are not protocols.
        cards=p.locator('details.protocol-card')
        assert cards.count()==50
        assert sorted(cards.evaluate_all("els=>els.map(el=>el.id)"))==sorted(f'protocol-{n}' for n in range(50))
        p.goto(base+'paths/');assert p.locator('.learning-path').count()==15
        p.goto(base+'explore/ionic-strength/');p.locator('[name=c2]').fill('10');assert '40' in p.locator('.readout strong').inner_text()
        assert p.locator('#compare,#clear-baseline').count()==0;p.locator('#reset').click();assert '25' in p.locator('.readout strong').inner_text()
        p.goto(base+'learn/electrolytes/');p.locator('#article-model-picker').select_option('davies');assert 'Activity coefficient' in p.locator('.readout').inner_text()
        p.goto(base+'learn/oer/');assert p.locator('math').count()>0
        p.locator('[data-medium=acid]').click();assert not p.locator('.alk-step').first.is_visible()
        p.locator('[data-medium=alkaline]').click();assert not p.locator('.acid-step').first.is_visible()
        p.locator('#article-model-picker').select_option('gas-yield');assert 'Product amount' in p.locator('.readout').inner_text()
        assert p.locator('#compare,#clear-baseline').count()==0
        p.goto(base+'analyze/');p.locator('#data-run').click();assert '0.002 C' in p.locator('#data-output').inner_text()
        p.locator('#data-raw').fill('x,y\n0,1\n1,3\n2,5');p.locator('#data-mode').select_option('fit');p.locator('#data-run').click();assert 'Slope: 2' in p.locator('#data-output').inner_text()
        with p.expect_download() as save:p.locator('#data-export').click()
        assert save.value.suggested_filename=='atlas-processed.csv'
        p.locator('#data-raw').fill('x,y\n0,1\n1,=3');p.locator('#data-run').click();assert 'Invalid numeric pair' in p.locator('#data-output').inner_text()
        p.goto(base+'virtual-lab/');assert 'Synthetic response' in p.locator('#ws-lab-output').inner_text()
        for experiment in ['rde','rrde','eis','chrono','ir','cv']:
            p.locator('#ws-experiment').select_option(experiment)
            assert p.locator('#ws-lab-output .plot').first.is_visible(),experiment
            assert p.locator('#ws-lab-output table').count()==0
            assert p.locator('#ws-lab-export').is_enabled() and p.locator('#ws-send').is_enabled()
            assert p.locator('#ws-cell svg').get_attribute('viewBox')=='0 0 480 380'
            assert p.locator('#ws-cell svg title').count()==1
            if i==0:
                p.locator('#ws-cell').screenshot(path=f'screenshots/cell-{experiment}.png',style='header {visibility:hidden!important}',animations='disabled')
            with p.expect_download() as save:p.locator('#ws-lab-export').click()
            assert save.value.suggested_filename=='atlas-synthetic-'+experiment+'.csv'
            assert len(Path(save.value.path()).read_text().splitlines())>80
        for experiment in ['cv-kinetic','cv-surface-kinetic']:
            p.locator('#ws-experiment').select_option(experiment)
            expect(p.locator('#ws-lab-output .plot').first).to_be_visible()
            assert p.locator('.kinetic-cv-diagnostics .plot').count()==2
            assert p.locator('#ws-lab-output table').count()==0
            assert 'Faradaic sampled peak separation' in p.locator('#ws-lab-output').inner_text()
            parameter='logK0' if experiment=='cv-kinetic' else 'logKs'
            before=p.locator('#ws-lab-output').inner_text()
            p.locator('[name='+parameter+']').fill('-1')
            assert p.locator('#ws-lab-export').is_disabled() and p.locator('#ws-send').is_disabled()
            p.locator('#ws-run').click()
            assert p.locator('#ws-lab-output').inner_text()!=before
            with p.expect_download() as save:p.locator('#ws-lab-export').click()
            assert save.value.suggested_filename=='atlas-synthetic-'+experiment+'.csv'
            lines=Path(save.value.path()).read_text().splitlines()
            assert 'faradaic_charge_C' in lines[0] and 'parameter_'+parameter in lines[0] and len(lines)>1000
            assert 'surface_red_fraction' in lines[0] if experiment=='cv-kinetic' else 'red_coverage_fraction_end' in lines[0]
            p.locator('[name=halfSteps]').fill('300.5');p.locator('#ws-run').click()
            assert 'Numerical intervals' in p.locator('#ws-lab-output').inner_text()
            assert p.locator('#ws-lab-export').is_disabled()
            p.locator('#ws-reset').click()
            for width in [360,390,768,1440]:
                p.set_viewport_size({'width':width,'height':900})
                assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),(experiment,width)
                if i==0 and width in [360,1440]:
                    p.locator('html').evaluate("el=>el.dataset.theme='light'")
                    p.locator('#virtual-workspace').screenshot(path=f'screenshots/{experiment}-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
            p.locator('#ws-send').click()
            expect(p.locator('h1')).to_have_text('Advanced experimental data analysis')
            assert p.locator('#ws-mode').input_value()=='cv'
            assert 'Synthetic trace transferred' in p.locator('#ws-origin').inner_text()
            p.locator('#ws-analyze').click()
            assert 'Cathodic charge' in p.locator('#ws-analysis-output').inner_text()
            p.goto(base+'virtual-lab/')
        for experiment in ['corrosion','seccm','atr-seiras','pm-irras','raman-sec','uvvis-nir','xps-spectrum','xrd-pattern','xas-edge','exafs-shell','operando-sync']:
            # Isolate each real browser download from previous documents/download quotas.
            # The guided case below separately verifies in-page experiment switching.
            p.context.close()
            p=new_test_page()
            p.set_viewport_size({'width':1440,'height':900})
            p.goto(base+'virtual-lab/')
            print(f'Phase C browser: scope={i}, experiment={experiment}',flush=True)
            p.locator('#ws-experiment').select_option(experiment)
            assert p.locator('#ws-lab-output .plot').first.is_visible(),experiment
            assert p.locator('#ws-lab-output table').count()==0
            assert p.locator('#ws-cell svg').count()==1
            assert p.locator('#ws-lab-export').is_enabled() and p.locator('#ws-send').is_enabled()
            p.locator('#ws-lab-export').evaluate("el=>el.scrollIntoView({block:'center',inline:'nearest'})")
            with p.expect_download() as save:p.locator('#ws-lab-export').click()
            assert save.value.suggested_filename=='atlas-synthetic-'+experiment+'.csv'
            assert len(Path(save.value.path()).read_text().splitlines())>80
            if experiment=='seccm':assert p.locator('.c-map-grid .c-map').count()==3
            if experiment in ['atr-seiras','pm-irras','raman-sec','uvvis-nir']:
                assert p.locator('.c-map').count()==1
                p.locator('#c-map-export').evaluate("el=>el.scrollIntoView({block:'center',inline:'nearest'})")
                with p.expect_download() as save:p.locator('#c-map-export').click()
                assert save.value.suggested_filename=='atlas-synthetic-'+experiment+'-spectral-map.csv'
                assert len(Path(save.value.path()).read_text().splitlines())>7000
            if experiment=='operando-sync':assert '100.0000%' in p.locator('#ws-lab-output').inner_text()
            if i==0 and experiment in ['corrosion','seccm','atr-seiras','xrd-pattern','operando-sync']:
                for width in [360,1440]:
                    p.set_viewport_size({'width':width,'height':900})
                    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),(experiment,width)
                    p.locator('html').evaluate("el=>el.dataset.theme='light'")
                    p.locator('#virtual-workspace').screenshot(path=f'screenshots/phase-c-{experiment}-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
        p.locator('.c-training summary').click()
        p.locator('#c-case').select_option('1');p.locator('#c-case-load').click()
        assert p.locator('#ws-experiment').input_value()=='seccm' and p.locator('[name=activity]').input_value()=='0'
        p.locator('[data-choice="1"]').click();assert 'Correct.' in p.locator('#c-case-feedback').inner_text()
        p.locator('#ws-send').click();expect(p.locator('h1')).to_have_text('Advanced experimental data analysis')
        assert p.locator('#ws-mode').input_value()=='overlay'
        assert 'Synthetic trace transferred' in p.locator('#ws-origin').inner_text()
        p.locator('#ws-analyze').click()
        assert p.locator('#ws-analysis-output .plot').first.is_visible()
        p.goto(base+'virtual-lab/')
        p.locator('#ws-experiment').select_option('rrde')
        nplot=p.locator('#rrde-apparent-n .plot')
        assert nplot.locator('.plot-y-tick').all_text_contents()==['2','2.5','3','3.5','4']
        ys=[float(pair.split(',')[1]) for pair in nplot.locator('polyline').get_attribute('points').split()]
        assert max(ys)-min(ys)<1e-6
        assert '3.520–3.520' in p.locator('#rrde-apparent-n').inner_text()
        p.locator('[name=noise]').fill('2');p.locator('#ws-run').click()
        ys=[float(x) for x in nplot.locator('.plot-sample').evaluate_all('(xs)=>xs.map(x=>x.getAttribute("cy"))')] if nplot.locator('.plot-sample').count() else [float(pair.split(',')[1]) for pair in nplot.locator('polyline').get_attribute('points').split()]
        assert max(ys)-min(ys)>1
        p.locator('#ws-reset').click()
        p.locator('[name=frac]').fill('100');p.locator('#ws-run').click()
        assert 'Primary 2e branch 100%' in p.locator('#ws-lab-output').inner_text()
        p.locator('#ws-send').click();expect(p.locator('h1')).to_have_text('Advanced experimental data analysis')
        assert 'Synthetic trace transferred' in p.locator('#ws-origin').inner_text()
        p.locator('#ws-analyze').click();assert 'valid rows' in p.locator('#ws-analysis-output').inner_text()
        for mode in ['tafel','kl','cv','chrono','eis','spectra','overlay','rrde']:
            p.locator('#ws-mode').select_option(mode);p.locator('#ws-example').click();p.locator('#ws-analyze').click()
            assert p.locator('#ws-analysis-output .plot').first.is_visible(),mode
        with p.expect_download() as save:p.locator('#ws-report').click()
        assert save.value.suggested_filename=='atlas-rrde-report.json'
        report=json.loads(Path(save.value.path()).read_text(encoding='utf-8'))
        assert report['version']==release
        with p.expect_download() as save:p.locator('#ws-svg').click()
        assert save.value.suggested_filename=='atlas-rrde-plot.svg'
        with p.expect_download() as save:p.locator('#ws-png').click()
        assert save.value.suggested_filename=='atlas-rrde-plot.png'
        p.locator('#ws-raw').fill('x,y,z\n0,1,=3');p.locator('#ws-analyze').click();assert p.locator('#ws-export').is_disabled()
        p.goto(base+'audit/');assert '78 article review records' in p.locator('main').inner_text();assert '80 model review records' in p.locator('main').inner_text()
        p.goto(base+'learn/orr-chemistry/');assert 'Step 1 of 5' in p.locator('#mp-output').inner_text()
        p.locator('#mp-medium').select_option('alkaline');p.locator('#mp-next').click()
        assert 'OOH* + OH⁻' in p.locator('#mp-output').inner_text()
        p.locator('#mp-path').select_option('peroxide')
        for _ in range(2):p.locator('#mp-next').click()
        assert 'HO₂⁻' in p.locator('#mp-output').inner_text() and 'Cycle complete' in p.locator('#mp-output').inner_text()
        p.locator('#mp-path').select_option('sequential')
        for _ in range(3):p.locator('#mp-next').click()
        assert 'net reaction, not an elementary step' in p.locator('#mp-output').inner_text()
        assert '4 e⁻ consumed' in p.locator('#mp-output').inner_text()
        with p.expect_download() as save:p.locator('#mp-export').click()
        assert save.value.suggested_filename=='atlas-orr-chemistry-sequential-alkaline-4.svg'
        assert '<svg' in Path(save.value.path()).read_text()
        p.goto(base+'mechanism-library/')
        for reaction,branch,steps in [('orr-chemistry','dissociative',5),('oer','aem',4),('her','volmer-tafel',3),('hor','tafel-volmer',3)]:
            p.locator('#mp-reaction').select_option(reaction);p.locator('#mp-path').select_option(branch)
            for _ in range(steps-1):p.locator('#mp-next').click()
            assert 'Cycle complete' in p.locator('#mp-output').inner_text()
            assert p.locator('#mp-next').is_disabled()
            p.locator('#mp-reset').click();assert p.locator('#mp-prev').is_disabled()
        p.locator('#mp-reaction').select_option('hpor');p.locator('#mp-path').select_option('hprr-cleavage');p.locator('#mp-medium').select_option('alkaline')
        p.locator('#mp-next').click();p.locator('#mp-next').click();assert 'Cycle complete' in p.locator('#mp-output').inner_text()
        p.locator('#mp-reaction').select_option('co2rr');assert p.locator('#mp-medium option').count()==1
        p.locator('#mp-comparison summary').click()
        assert 'Different net species balances' in p.locator('#mp-compare-output').inner_text()
        assert 'Formic acid' in p.locator('#mp-compare-output').inner_text()
        p.locator('#mp-reaction').select_option('orr-chemistry');p.locator('#mp-path').select_option('associative')
        p.locator('#mp-compare-path').select_option('sequential');assert 'Same net species balance' in p.locator('#mp-compare-output').inner_text()
        p.locator('#mp-energetics summary').click()
        p.locator('[data-mp-energy=U]').fill('1.229');assert p.locator('#mp-energy-result svg').is_visible()
        assert p.locator('#mp-energy-result tbody tr').count()==5
        p.locator('[data-mp-energy=U]').fill('');assert 'finite' in p.locator('#mp-energy-result').inner_text()
        p.locator('#mp-path').select_option('peroxide');assert 'withheld' in p.locator('#mp-energy-controls').inner_text()
        for reaction,path,steps in [('co-oxidation','co-oh',3),('alcohol-oxidation','methanol-co',3),('no3rr','ammonium',2),('nrr','ammonium',1)]:
            p.locator('#mp-reaction').select_option(reaction);p.locator('#mp-path').select_option(path)
            for _ in range(steps-1):p.locator('#mp-next').click()
            assert p.locator('#mp-next').is_disabled()
            assert ('Cycle complete' if reaction in ['co-oxidation','alcohol-oxidation'] else 'Net product sequence complete') in p.locator('#mp-output').inner_text()
        p.locator('#mp-reaction').select_option('orr-chemistry');p.locator('#mp-path').select_option('associative')
        for width in [360,390,768,1440]:
            p.set_viewport_size({'width':width,'height':900})
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
            if i==0 and width in [360,1440]:
                p.locator('html').evaluate("el=>el.dataset.theme='light'")
                p.locator('#mp-comparison').screenshot(path=f'screenshots/mechanism-compare-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
                p.locator('#mp-energetics').screenshot(path=f'screenshots/mechanism-che-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
        p.locator('#mp-reaction').select_option('co2rr');p.locator('#mp-path').select_option('formic-acid')
        p.locator('#mp-next').click()
        if i==0:p.locator('#mp-output').screenshot(path='screenshots/mechanism-formic-acid.png',style='header {visibility:hidden!important}',animations='disabled')
        assert p.locator('#mp-reaction option').count()==20
        # Check actual rendered geometry for every formal step, not just page overflow.
        if i==0:
            geometry=p.evaluate("""()=>{const tmp=document.createElement('div');tmp.style.cssText='position:absolute;left:-10000px;top:0;width:900px';document.body.append(tmp);let steps=0,diagrams=0,issues=[];const rect=e=>e.getBoundingClientRect();const overlap=(a,b)=>a.left<b.right-.2&&a.right>b.left+.2&&a.top<b.bottom-.2&&a.bottom>b.top+.2;
            try{for(const [id,d] of Object.entries(wsMechanisms))for(const path of d.paths)for(const m of mpMedia(path))for(const [i,row] of mpTrace(id,path.id,m).rows.entries()){steps++;for(const stacked of [false,true]){diagrams++;tmp.innerHTML=mpSVG(row,m,stacked);const svg=tmp.firstElementChild;svg.style.display='block';svg.style.width=stacked?'300px':'650px';for(const h of svg.querySelectorAll('.mp-bulk-heading')){const panel=h.parentElement,items=[...panel.querySelectorAll('.mp-bulk-species')];const box=rect(panel.querySelector('rect'));for(const [j,g] of items.entries()){const br=rect(g),mol=rect(g.querySelector('.mp-bulk-molecule')),lab=rect(g.querySelector('.mp-bulk-label'));const problems=[];if(overlap(mol,lab))problems.push('molecule/label');if(overlap(br,rect(h)))problems.push('heading');if(br.left<box.left-.2||br.right>box.right+.2||br.top<box.top-.2||br.bottom>box.bottom+.2)problems.push('outside panel');if(items.slice(j+1).some(other=>overlap(br,rect(other))))problems.push('adjacent species');if(problems.length)issues.push([id,path.id,m,i,stacked,g.textContent,problems]);}}}}}finally{tmp.remove()}return {steps,diagrams,issues}}""")
            assert geometry['steps']>=152 and geometry['diagrams']==2*geometry['steps'],geometry
            assert not geometry['issues'],geometry
            print('B3 bulk-species geometry:',geometry)
        for reaction,path,medium,steps in [('chloride-oxidation','hydrolysis','acid',1),('formic-oxidation','indirect-co','acid',3),('co-reduction','ethanol','acid',1),('ammonia-oxidation','nitrate','alkaline',1),('urea-oxidation','carbonate','alkaline',1),('sulfite-oxidation','oxygen','aqueous',1),('quinone-redox','two-electron','aprotic',2),('aprotic-oxygen','disproportionation','aprotic',5),('copper-deposition','cu1-sequence','aqueous',2),('iodide-redox','association-sequence','aqueous',2)]:
            p.locator('#mp-reaction').select_option(reaction);p.locator('#mp-path').select_option(path)
            assert p.locator('#mp-medium').input_value()==medium
            for _ in range(steps-1):p.locator('#mp-next').click()
            assert p.locator('#mp-next').is_disabled()
            assert ('Cycle complete' if reaction=='formic-oxidation' else 'Net product sequence complete') in p.locator('#mp-output').inner_text()
            if i==0 and reaction in ['quinone-redox','aprotic-oxygen','formic-oxidation']:
                for width in [360,1440]:
                    p.set_viewport_size({'width':width,'height':900})
                    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
                    p.locator('.mechanism-player').screenshot(path=f'screenshots/b3-{reaction}-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
        p.locator('#mp-reaction').select_option('quinone-redox');p.locator('#mp-path').select_option('two-electron')
        p.locator('#mp-energetics').evaluate('el=>el.open=true')
        assert 'Supply every' in p.locator('#mp-energy-result').inner_text()
        p.locator('[data-mp-energy=dU]').fill('0.5');p.locator('[data-mp-energy=step0]').fill('-0.3');p.locator('[data-mp-energy=step1]').fill('0.7')
        assert '1.400' in p.locator('#mp-energy-result').inner_text()
        p.locator('#mp-reaction').select_option('orr-chemistry')
        p.emulate_media(reduced_motion='reduce');p.reload()
        assert p.locator('#mp-play').is_disabled()
        p.emulate_media(reduced_motion='no-preference')
        for width in [360,390,768,1440]:
            p.set_viewport_size({'width':width,'height':900})
            p.locator('#mp-reaction').select_option('orr-chemistry');p.locator('#mp-path').select_option('dissociative')
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
            if i==0 and width in [360,1440]:
                p.locator('html').evaluate("el=>el.dataset.theme='light'")
                assert p.locator('html').get_attribute('data-theme')=='light'
                assert p.locator('.mp-diagram-stacked').is_visible()==(width<=620)
                assert p.locator('.mp-diagram:not(.mp-diagram-stacked)').is_visible()==(width>620)
                p.locator('.mechanism-player').screenshot(path=f'screenshots/mechanism-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
                p.locator('html').evaluate("el=>el.dataset.theme='dark'")
                assert p.locator('html').get_attribute('data-theme')=='dark'
                p.locator('.mechanism-player').screenshot(path=f'screenshots/mechanism-dark-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
                p.locator('html').evaluate("el=>el.dataset.theme='light'")
                p.goto(base+'surface-explorer/')
                p.locator('html').evaluate("el=>el.dataset.theme='light'")
                for structure,facet in [('BCC','110'),('HCP','0001')]:
                    p.locator('#adv-structure').select_option(structure);p.locator('#adv-facet').select_option(facet)
                    p.locator('#adv-depth').select_option('3');p.locator('#adv-tilt').fill('65')
                    p.locator('.adv-grid').first.screenshot(path=f'screenshots/surface-{structure}-{width}.png',style='header {visibility:hidden!important}',animations='disabled')
                p.goto(base+'mechanism-library/')
        p.goto(base+'explore/rrde/');p.locator('#preset').select_option(index=1);assert '85.60%' in p.locator('.readout').inner_text()
        p.locator('[name=ring]').fill('-1');assert p.locator('[role=alert]').is_visible()
        p.locator('#reset').click();assert '66.67%' in p.locator('.readout').inner_text()
        with p.expect_download() as save:p.locator('#csv').click()
        assert save.value.suggested_filename=='rrde.csv'
        p.locator('[name=disk]').fill('0')
        expect(p.locator('.readout strong')).to_have_text('Not interpretable')
        expect(p.locator('.readout')).to_contain_text('200.00%')
        p.locator('#reset').click()
        p.locator('[name=diskThreshold]').fill('2')
        expect(p.locator('.readout strong')).to_have_text('Not interpretable')
        p.goto(base+'explore/nernst/')
        p.locator('[name=Q]').fill('10')
        assert p.locator('input[type=range]').get_attribute('aria-valuetext').startswith('10 ')
        p.goto(base+'search/?q=rotating+ring+disk')
        expect(p.locator('#results a[href*="explore/rrde/"]')).to_be_visible()
        expect(p.locator('#results a[href*="analysis=rrde"]')).to_be_visible()
        p.locator('#results a[href*="experiment=rrde"]').click()
        expect(p.locator('#ws-experiment')).to_have_value('rrde')
        p.goto(base+'search/?q=RRDE')
        p.locator('#results a[href*="analysis=rrde"]').click()
        expect(p.locator('#rd-legacy')).to_be_visible()
        p.goto(base+'search/?q=oxygen+reduction')
        assert p.locator('#results a.row').first.get_attribute('href').endswith('learn/orr-chemistry/')
        p.goto(base+'search/?q=oxygen')
        expect(p.locator('#results a[href*="aprotic-oxygen/#mechanism"]')).to_be_visible()
        p.goto(base+'explore/eis/')
        for circuit,equation in [('R','Z = R'),('C','Z = 1/(iωC)'),('R ∥ C','Z = R/(1 + iωRC)'),('Rs + (R ∥ C)','Z = Rs + R/(1 + iωRC)')]:
            p.locator('[name=kind]').select_option(circuit)
            expect(p.locator('#selected-model-equation math')).to_have_attribute('aria-label',equation)
            expect(p.locator('#selected-model-equation svg')).to_have_attribute('aria-label','Circuit: '+circuit)
        p.locator('[name=view]').select_option('Bode phase')
        assert 'Phase' in p.locator('.plot').text_content()
        # MathML rendering: both magnitude bars must stay at the same height as I, not stretch to the radical.
        p.goto(base+'learn/diffusion/#experimental-case')
        equation=p.locator('math').filter(has=p.locator('mo[form="prefix"][stretchy="false"]')).first
        expect(equation).to_be_visible()
        bars=equation.locator('mo[fence="true"]').evaluate_all("els=>els.map(e=>({h:e.getBoundingClientRect().height,w:e.getBoundingClientRect().width}))")
        assert len(bars)==2 and abs(bars[0]['h']-bars[1]['h'])<=1 and bars[0]['h']>0,bars
        radical=equation.locator('msqrt').bounding_box()
        assert radical and bars[0]['h']<radical['height'],(bars,radical)
        # Improvement regressions: shared discovery and reproducible states.
        p.goto(base)
        assert p.locator('script[src$="assets/shell.js"]').count()==1
        assert p.locator('script[src$="assets/atlas.js"]').count()==0
        expect(p.get_by_role('link',name='Learn the fundamentals')).to_be_visible()
        expect(p.get_by_role('link',name='Download standalone HTML')).to_have_attribute('download','ElectroChem-Atlas.html')
        p.get_by_role('link',name='Learn the fundamentals').click()
        expect(p.locator('#course-first-principles')).to_have_attribute('open','')
        p.goto(base+'learn/potentiostat/')
        expect(p.locator('.lesson-opening')).to_contain_text('Suggested prerequisites')
        expect(p.get_by_text('Worked scenario: what does the feedback loop actually control?')).to_be_visible()
        p.goto(base+'explore/')
        p.locator('#model-query').fill('impedance')
        assert p.locator('#model-discovery a:visible').count()>0
        assert p.locator('#model-discovery a[hidden]').count()>0
        p.goto(base+'explore/eis/')
        p.locator('[name=kind]').select_option('C')
        p.locator('[name=c]').fill('33')
        p.goto(p.locator('#model-share').get_attribute('href'))
        expect(p.locator('[name=kind]')).to_have_value('C')
        expect(p.locator('[name=c]')).to_have_value('33')
        with p.expect_download() as save:p.locator('#model-config').click()
        config=json.loads(save.value.path().read_text())
        assert config['model']=='eis' and config['parameters']['kind']=='C' and config['parameters']['c']==33
        p.goto(base+'search/?q=RRDE')
        p.locator('#search-type').select_option('Research analysis')
        expect(p.locator('#results a[href*="analysis=rrde"]')).to_be_visible()
        assert p.locator('#results a[href*="experiment=rrde"]').count()==0
        p.goto(base+'lab/')
        p.locator('#protocol-category').select_option(index=1)
        assert p.locator('.protocol-group:visible').count()==1
        method=p.locator('.protocol-card:visible .protocol-content').first.get_attribute('id')
        assert method.startswith('method-')
        p.goto(base+'lab/#'+method)
        expect(p.locator('#'+method)).to_be_visible()
        p.goto(base+'materials/')
        p.locator('[data-catalog-query]').fill('Platinum')
        expect(p.locator('#material-catalog a[href*="materials/pt/"]')).to_be_visible()
        p.goto(base+'comparison/?kind=material&left=pd&right=pt')
        expect(p.locator('#adv-left')).to_have_value('pd')
        expect(p.locator('#adv-right')).to_have_value('pt')
        p.locator('#adv-context-electrolyte').fill('0.1 M acid')
        p.goto(p.locator('#adv-compare-share').get_attribute('href'))
        expect(p.locator('#adv-context-electrolyte')).to_have_value('0.1 M acid')
        p.goto(base+'surface-explorer/')
        p.locator('#adv-second-facet').select_option('100')
        expect(p.locator('#adv-surface-second svg')).to_be_visible()
        expect(p.locator('#adv-geometry')).to_contain_text('equal scale')
        p.goto(base+'mechanism-library/?reaction=orr-chemistry&path=peroxide&medium=alkaline&step=2')
        expect(p.locator('#mp-path')).to_have_value('peroxide')
        expect(p.locator('#mp-medium')).to_have_value('alkaline')
        expect(p.locator('#mp-output')).to_contain_text('Step 2')
        p.goto(p.locator('#mp-share').get_attribute('href'))
        expect(p.locator('#mp-output')).to_contain_text('Step 2')
        # Unrecognized selection values must never become markup or executable attributes.
        from urllib.parse import urlencode
        p.goto(base+'mechanism-library/?'+urlencode({'reaction':'<img src=x onerror=alert(1)>','path':'<img src=x>','medium':'"><svg onload=alert(1)>','step':'-1'}))
        expect(p.locator('#mp-output')).to_contain_text('Step 1')
        assert p.locator('#mp-output img, #mp-output [onload], #mp-output [onerror]').count()==0
        p.goto(base+'advanced-lab/?experiment=xps')
        p.locator('#adv-send').click()
        expect(p.locator('#rd-transfer')).to_be_visible()
        p.locator('#rd-transfer').click()
        assert 'Emission angle' in p.locator('#rd-text').input_value()
        expect(p.locator('#rd-origin')).to_have_value('synthetic')
        p.goto(base+'audit/')
        p.locator('#review-filter').select_option('independently reviewed')
        expect(p.locator('#review-count')).to_have_text('0 matching records')
        p.locator('#review-filter').select_option('numerically benchmarked')
        expect(p.locator('#review-rows tr:visible')).to_have_count(1)
    p.goto((here/'ElectroChem-Atlas.html').as_uri())
    assert p.locator('.hero-topic-link').count()==4
    p.get_by_role('link',name='Start the ORR sequence').click()
    expect(p.locator('h1')).to_have_text('Oxygen reduction pathways')
    p.go_back();expect(p.locator('h1')).to_have_text('ElectroChem Atlas')
    standalone=(here/'ElectroChem-Atlas.html').as_uri()
    oa_page=new_test_page()
    check_origins_discover(oa_page,standalone,True)
    check_origins_lab(oa_page,standalone,True)
    oa_page.context.close()
    # Use a fresh tab for standalone history, independent of hosted browsing.
    nav_page=new_test_page()
    check_atlas_navigation(nav_page,standalone+'#/reactions',True)
    nav_page.context.close()
    p.goto(standalone+'#/paths?open=course-first-principles')
    expect(p.locator('#course-first-principles')).to_have_attribute('open','')
    p.goto(standalone+'#/learn/diffusion?course=first-principles')
    expect(p.locator('.study-figure svg')).to_be_visible()
    expect(p.locator('[data-study-course-context]')).to_contain_text('First principles')
    p.goto(standalone+'#/learn/rotation')
    p.get_by_role('link',name='Explore this concept in the knowledge map').click()
    expect(p.locator('#lib-map-select')).to_have_value('rotation')
    assert p.url.endswith('#/knowledge-map?focus=rotation')
    p.locator('#kg-open-resource').click()
    assert p.url.endswith('#/learn/rotation')
    p.go_back()
    expect(p.locator('#lib-map-select')).to_have_value('rotation')
    p.goto(standalone+'#/learn/tafel-method?open=experimental-case')
    p.locator('[data-ec-reveal]').click()
    expect(p.locator('[data-ec-results] .ec-case-result')).to_have_count(2)
    p.locator('[data-ec-window]').select_option('high')
    expect(p.locator('[data-ec-status]')).to_contain_text('Original data are unchanged')
    p.goto(standalone+'#/research?analysis=tafel')
    expect(p.locator('#rd-legacy-tab')).to_have_attribute('aria-pressed','true')
    expect(p.locator('#ws-mode')).to_have_value('tafel')
    expect(p.locator('#ws-raw')).to_be_visible()
    p.locator('#ws-analyze').click()
    expect(p.locator('#ws-export')).to_be_enabled()
    p.goto(standalone+'#/learn/faradaic?open=experimental-case')
    p.locator('[data-ec-reveal]').click()
    expect(p.locator('.ec-case-result').last).to_contain_text('80 ± 3.67 percentage points')
    p.goto(standalone+'#/learn/potential?open=guided-investigation')
    p.locator('[data-foundation-load="two-electron"]').click()
    expect(p.locator('#model [name=n]')).to_have_value('2')
    expect(p.locator('#model .readout strong')).to_contain_text('0.37042')
    expect(p.locator('[data-foundation-visual]')).to_contain_text('Equilibrium potential')
    p.goto(standalone+'#/learn/cv-method')
    p.locator('[data-fv-scrub]').focus();p.keyboard.press('End')
    expect(p.locator('[data-fv-cursor-status]')).to_contain_text('End of return sweep')
    p.goto(standalone+'#/knowledge-map?focus=equation%3Anernst')
    p.locator('#kg-open-resource').click()
    expect(p.locator('#equation-nernst')).to_have_attribute('open','')
    p.goto(standalone+'#/knowledge-map?focus=experiment%3Aeis')
    p.locator('#kg-open-resource').click()
    expect(p.locator('#ws-experiment')).to_have_value('eis')
    p.goto(standalone+'#/knowledge-map?focus=not-a-lesson')
    expect(p.locator('#lib-map-select')).to_have_value('interface')
    p.goto(standalone+'#/explore/ir-tafel?f=100')
    expect(p.locator('#it-main svg')).to_be_visible()
    expect(p.locator('#it-insight')).to_contain_text('fitted slope is 35 mV/dec')
    assert not errors,errors
    assert not externals,externals
    browser.close()
    for server in servers:server.shutdown()
print('Passed all static routes at root and project base, four viewport widths, interactive controls, offline navigation and runtime checks.')
