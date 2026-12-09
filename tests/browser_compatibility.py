"""Focused hosted and standalone browser acceptance; Linux WebKit is not Apple Safari.
Original synthetic instrument-layout fixtures; no real instrument certification.
"""
import json,sys,tempfile
from functools import partial
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright,expect
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
root=Path("dist").resolve()
server=ThreadingHTTPServer(("127.0.0.1",0),partial(Handler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}/"
name=sys.argv[1]
# Distinct synthetic cathodic scans, same explicit reference and geometric normalization.
mpt=b"EC-Lab ASCII FILE\nNb header lines : 4\nSynthetic reference fixture\nEwe/V\tj/mA cm-2\n0.60\t-0.1\n0.50\t-0.2\n0.40\t-0.3\n"
dta=b"EXPLAIN\nCURVE\tTABLE\t3\n\tEwe\tj\n\tV\tmA/cm2\n\t0.60\t-0.2\n\t0.50\t-0.4\n\t0.40\t-0.6\n"
try:
    with sync_playwright() as pw:
        browser=getattr(pw,name).launch()
        ctx=browser.new_context(viewport={"width":390,"height":844},accept_downloads=True)
        page=ctx.new_page()
        page.on("dialog",lambda d:d.accept())
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(base+"learn/cv-method/")
        expect(page.locator("#equations + .math-scroll math")).to_be_visible()
        expect(page.locator("#model .readout")).to_be_visible()
        assert page.locator("#compare,#clear-baseline").count()==0
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        page.goto(base+"explore/nernst/")
        page.locator("[name=Q]").fill("10")
        expect(page.locator(".readout strong")).to_be_visible()
        with page.expect_download() as save:page.locator("#csv").click()
        assert len(save.value.path().read_bytes())>100
        # Main workbench: mobile sticky plot, guided experiment and live change from a lower parameter.
        page.goto(base+"explore/origins-activity/")
        expect(page.locator("#od-landing")).to_be_visible()
        page.locator('#od-landing [data-od-mode="discover"]').click()
        expect(page.locator("#od-plot svg")).to_be_visible()
        expect(page.locator("#od-interface svg")).to_be_visible()
        page.locator("#od-micro").click()
        expect(page.locator("#od-insight")).to_contain_text("4Dr")
        page.locator("#od-value").evaluate("el=>{el.value='60';el.dispatchEvent(new Event('input',{bubbles:true}))}")
        expect(page.locator("#od-sites")).not_to_have_text("1×")
        page.wait_for_function("""()=>['od-plot','od-interface','od-editor'].every(id=>{
          const el=document.getElementById(id),r=el.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+2&&r.height>0;
        })""")
        page.locator('#od-discover [data-od-mode="expert"]').click()
        expect(page.locator("#oa-geometry")).to_have_value("microdisk")
        expect(page.locator("#oa-reaction")).to_have_value("ORR")
        page.goto(base+"explore/origins-activity/?reaction=OER&mode=expert")
        expect(page.locator("#oa-plot svg")).to_be_visible()
        page.locator("#oa-level").select_option("beginner")
        page.locator('[data-oa-guide="0"]').click()
        expect(page.locator("#oa-live-current")).to_have_text("2×")
        page.locator("#oa-level").select_option("advanced")
        page.locator("#oa-geometry").select_option("cylinder")
        field=page.locator('[data-oa-group="side"][data-oa-field="tof"]')
        field.evaluate("el=>el.scrollIntoView({block:'center'})")
        page.wait_for_function("()=>{const r=document.getElementById('oa-live').getBoundingClientRect();return r.top>=0&&r.top<=90&&r.bottom<innerHeight}")
        previous=page.locator("#oa-live-current").inner_text()
        field.fill("30")
        expect(page.locator("#oa-live-current")).not_to_have_text(previous)
        page.locator("#oa-collapse").click()
        expect(page.locator("#oa-plot")).to_be_hidden()
        page.locator("#oa-collapse").click()
        expect(page.locator("#oa-plot svg")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        page.goto(base+"research/")
        def load(filename,data,fmt,another=False):
            if another:page.locator("#rd-new-import").click()
            page.locator("#rd-file").set_input_files({"name":filename,"mimeType":"text/plain","buffer":data})
            expect(page.locator("#rd-import-status")).to_contain_text("bytes. Choose origin")
            expect(page.locator("#rd-format")).to_have_value(fmt)
            page.locator("#rd-origin").select_option("synthetic")
            page.locator("#rd-reference").evaluate('el=>el.closest("details").open=true')
            page.locator("#rd-reference").fill("RHE; synthetic known reference")
            page.locator("#rd-preview").click()
            for col,role,unit in [(0,"potential","V"),(1,"currentDensity","mA/cm²")]:
                row=page.locator(f'#rd-columns [data-column="{col}"]')
                row.locator("[data-role]").select_option(role)
                row.locator("[data-unit]").select_option(unit)
                if role=="currentDensity":row.locator("[data-basis] select").select_option("geometric")
            page.locator("#rd-confirm").click()
            expect(page.locator("#rd-active")).to_contain_text(filename)
            return page.locator("#rd-dataset-select").input_value()
        first=load("fixture.mpt",mpt,"mpt")
        second=load("fixture.dta",dta,"gamry",True)
        page.locator("#rd-operation").select_option("offset")
        page.locator("#rd-target").select_option("c1")
        page.locator("#rd-offset").fill("0.00001")
        page.locator("#rd-op-preview").click()
        page.locator("#rd-apply").click()
        expect(page.locator("#rd-active")).to_contain_text("1 applied operations")
        with page.expect_download() as save:page.locator("#rd-raw-export").click()
        assert save.value.path().read_bytes()==dta
        page.locator("#rd-fit-tab").click()
        page.locator("#ra-align-target").evaluate('el=>el.closest("details").open=true')
        page.locator("#ra-align-target").fill("0.45")
        page.locator("#ra-align-gap").fill("0.11")
        page.locator("#ra-align-confirm").check()
        for id,rpm in [(first,"400"),(second,"1600")]:
            row=page.locator(f'[data-align-id="{id}"]')
            row.locator("[data-align-use]").check()
            row.locator("[data-align-rpm]").fill(rpm)
        page.locator("#rd-align-run").click()
        expect(page.locator("#ra-align-status")).to_contain_text("2 traces aligned")
        with page.expect_download() as save:page.locator("#rd-align-provenance").click()
        provenance=json.loads(save.value.path().read_text())
        assert abs(provenance["records"][0]["value"]+.00025)<1e-12
        assert abs(provenance["records"][1]["value"]+.00051)<1e-12
        assert provenance["records"][0]["method"]=="linear"
        page.locator("#ra-fit-method").select_option("linear")
        page.locator("#rd-fit-run").click()
        expect(page.locator("#ra-fit-status")).to_contain_text("output rows")
        with page.expect_download() as save:page.locator("#rd-fit-json").click()
        fit=json.loads(save.value.path().read_text())
        page.locator("#rd-plot-tab").click()
        page.locator("#rd-plot-run").click()
        expect(page.locator("#ra-plot-output svg.ra-chart").first).to_be_visible()
        with page.expect_download() as save:page.locator("#rd-plot-data").click()
        assert len(save.value.path().read_bytes())>50
        page.locator("#rd-projects-tab").click()
        page.locator("#ra-project-title").fill("Compatibility fixture")
        page.locator("#rd-project-save").click()
        expect(page.locator("#ra-project-status")).to_contain_text("Project saved explicitly")
        with page.expect_download() as save:page.locator("#rd-project-export").click()
        project=save.value.path().read_bytes()
        doc=json.loads(project)
        assert doc["workspace"]["activeDatasetId"]==second
        assert len(doc["datasets"])==2 and len(doc["datasets"][1]["recipe"])==1
        page.reload()
        page.locator("#rd-projects-tab").click()
        page.locator("#ra-project-saved").select_option("Compatibility fixture")
        page.locator("#rd-project-open").click()
        expect(page.locator("#ra-project-status")).to_contain_text("Restored 2 verified datasets")
        expect(page.locator("#rd-dataset-select")).to_have_value(second)
        page.locator("#rd-fit-tab").click()
        page.locator("#rd-fit-replay").click()
        expect(page.locator("#ra-fit-status")).to_contain_text("output rows")
        with page.expect_download() as save:page.locator("#rd-fit-json").click()
        replay=json.loads(save.value.path().read_text())
        assert fit["summary"]==replay["summary"] and fit["config"]==replay["config"]
        page.locator("#rd-projects-tab").click()
        page.locator("#ra-project-file").set_input_files({"name":"project.json","mimeType":"application/json","buffer":project})
        expect(page.locator("#ra-project-status")).to_contain_text("Restored 2 verified datasets")
        for width in (390,1280):
            page.set_viewport_size({"width":width,"height":900})
            page.goto(base+"learn/diffusion/")
            expect(page.locator("#equations + .math-scroll math")).to_be_visible()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        page.goto(base)
        page.wait_for_function("navigator.serviceWorker && navigator.serviceWorker.controller !== null",timeout=120000)
        ctx.set_offline(True)
        page.goto(base+"explore/rrde/")
        expect(page.locator(".readout strong")).to_be_visible()
        page.goto(base+"learn/cv-method/")
        expect(page.locator("#equations + .math-scroll math")).to_be_visible()
        ctx.set_offline(False)
        page.goto((root/"offline.html").as_uri()+"#/learn/cv-method")
        expect(page.locator("#equations + .math-scroll math")).to_be_visible()
        assert not errors,errors
        print(f"{name}: learning, model, instrument-layout imports, alignment, applied processing, fit/plot exports, project JSON/IndexedDB, offline cache and standalone passed; physical devices not tested.")
        ctx.close();browser.close()
finally:
    server.shutdown()
