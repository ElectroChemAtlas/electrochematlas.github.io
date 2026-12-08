"""Audit every distinct static MathML expression in every generated hosted route.
Inspect real Chromium layout at mobile and desktop widths using production CSS.
This is a formatting regression, not a scientific validation of formulas.
"""
from pathlib import Path
import re
from collections import defaultdict
from playwright.sync_api import sync_playwright

root = Path("dist")
docs = sorted(root.rglob("index.html"))
assert docs, "Build dist before auditing equations"
equations = defaultdict(list)
for path in docs:
    source = path.read_text(encoding="utf-8")
    for expression in re.findall(r"<math\b[^>]*>.*?</math>", source, flags=re.S | re.I):
        equations[expression].append(str(path.relative_to(root)))
assert len(equations) >= 80, f"Unexpectedly small MathML inventory: {len(equations)}"
assert any("learn/cv-method/index.html" in paths for paths in equations.values())
assert any("learn/diffusion/index.html" in paths for paths in equations.values())
css = (root / "assets/atlas.css").read_text(encoding="utf-8")
# Only generated trusted markup from the build is used here, not input from the network.
body = "".join(f'<section class="math-scroll" data-equation="{i}">{eq}</section>' for i, eq in enumerate(equations))
html = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+css+'</style><main>'+body+'</main>'
with sync_playwright() as pw:
    browser = pw.chromium.launch(args=["--no-sandbox"])
    for width in (390,1280):
        page = browser.new_page(viewport={"width":width,"height":900})
        page.set_content(html)
        page.evaluate("document.fonts.ready")
        result = page.evaluate("""() => {
          const errors=[]; let pairs=0;
          for (const math of document.querySelectorAll('math')) {
            const index=Number(math.closest('[data-equation]').dataset.equation);
            const bars=[...math.querySelectorAll('mo')].filter(el=>el.textContent.trim()==='|');
            const groups=new Set(bars.map(el=>el.parentElement));
            for (const group of groups) {
              const direct=[...group.children].filter(el=>el.localName==='mo'&&el.textContent.trim()==='|');
              if(group.localName!=='mrow'||direct.length!==2){errors.push([index,'ungrouped absolute-value delimiters']);continue;}
              const [a,b]=direct,children=[...group.children];
              if(a!==children[0]||b!==children.at(-1)||a.getAttribute('form')!=='prefix'||b.getAttribute('form')!=='postfix'||a.getAttribute('fence')!=='true'||b.getAttribute('fence')!=='true'||!['true','false'].includes(a.getAttribute('stretchy'))||a.getAttribute('stretchy')!==b.getAttribute('stretchy')){errors.push([index,'incorrect fence attributes']);continue;}
              const ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();
              if(ar.height<=0||br.height<=0||Math.abs(ar.height-br.height)>1.5||Math.abs(ar.top-br.top)>1.5)errors.push([index,'mismatched fence geometry',ar.height,br.height,ar.top,br.top]);
              if(a.getAttribute('stretchy')==='false'){
                const content=children.slice(1,-1).map(el=>el.getBoundingClientRect());
                const height=Math.max(...content.map(r=>r.bottom))-Math.min(...content.map(r=>r.top));
                if(ar.height>height*1.5+2)errors.push([index,'simple fence incorrectly stretched',ar.height,height]);
              }
              pairs++;
            }
          }
          return {pairs,errors};
        }""")
        # Eight model equations are published as static MathML; the ninth
        # (Advanced Lab deposition) is generated only when its scenario loads.
        assert result["pairs"] >= 8, f"Missing static magnitude expressions: {result}"
        errors=[(list(equations.values())[i][:5],*rest) for i,*rest in result["errors"]]
        assert not errors, (width, errors)
        print(f"MathML: {len(docs)} hosted routes; {len(equations)} distinct expressions; {result['pairs']} absolute-value pairs; {width}px; no fence violations.")
        page.close()
    # Verify each expected model has a paired magnitude expression in its own
    # published page; the deduplicated count alone cannot guarantee coverage.
    for model in ("cottrell","cv","levich","faraday","faradaic-efficiency","gas-yield","ratio-uncertainty","kl"):
        path=f"explore/{model}/index.html"
        assert any(path in routes and 'form="prefix"' in eq and 'form="postfix"' in eq for eq,routes in equations.items()), path

    # Also exercise dynamically rendered standalone lessons and all Advanced Lab
    # scenario equations, including the ninth absolute-value expression.
    standalone=(root/"offline.html").resolve().as_uri()
    page=browser.new_page(viewport={"width":390,"height":844})
    for lesson in ("cv-method","diffusion"):
        page.goto(standalone+"#/learn/"+lesson)
        math=page.locator("#equations + .math-scroll math").first
        assert math.count()==1,lesson
        bars=math.locator('mo[fence="true"]').evaluate_all("els=>els.map(e=>e.getBoundingClientRect().height)")
        assert len(bars)==2 and bars[0]>0 and abs(bars[0]-bars[1])<=1.5,(lesson,bars)
    for width in (390,1280):
        page.set_viewport_size({"width":width,"height":900})
        page.goto(standalone+"#/advanced-lab")
        picker=page.locator("#adv-experiment")
        picker.wait_for()
        scenarios=picker.locator("option").evaluate_all("els=>els.map(e=>e.value)")
        assert "deposition" in scenarios
        for scenario in scenarios:
            picker.select_option(scenario)
            equation=page.locator("#adv-refs math")
            equation.wait_for(state="visible")
            bars=equation.locator('mo').evaluate_all("""els=>els.filter(e=>e.textContent.trim()==='|').map(e=>{const r=e.getBoundingClientRect();return {height:r.height,top:r.top,form:e.getAttribute('form'),fence:e.getAttribute('fence'),stretch:e.getAttribute('stretchy')}})""")
            if scenario=="deposition":
                assert len(bars)==2 and bars[0]["form"]=="prefix" and bars[1]["form"]=="postfix",(scenario,bars)
            if bars:
                assert len(bars)==2 and all(b["fence"]=="true" and b["height"]>0 for b in bars),(scenario,bars)
                assert bars[0]["stretch"]==bars[1]["stretch"] and abs(bars[0]["height"]-bars[1]["height"])<=1.5 and abs(bars[0]["top"]-bars[1]["top"])<=1.5,(scenario,bars)
        print(f"Advanced Lab: {len(scenarios)} dynamically rendered scenario equations checked at {width}px, including deposition magnitude.")
    browser.close()
