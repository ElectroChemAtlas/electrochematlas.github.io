# ElectroChem Atlas

<img src="assets/logo.svg" alt="ElectroChem Atlas logo" width="76" />

**An interactive encyclopedia of electrochemistry, from fundamental principles to experimental research.**

Created and maintained by **[Dr. Pouya Hosseini](https://drpouyahosseini.github.io/)** as an independent scientific education project.

**[Explore ElectroChem Atlas →](https://electrochematlas.github.io/)**

## About

ElectroChem Atlas connects electrochemical theory, physical intuition, mathematical models and experimental methods in a single browser-based learning environment. Its purpose is to help students, educators and researchers understand electrochemical phenomena, explore the influence of experimental parameters and interpret measurements critically.

The Atlas covers thermodynamics, electrode interfaces, kinetics, mass transport, electrocatalysis, surface and materials science, characterization, energy devices, corrosion and electroanalysis.

## Explore the Atlas

| Section | What you can do |
| --- | --- |
| [Learn](https://electrochematlas.github.io/learn/) | Study electrochemical concepts from foundations to advanced methods and research practice. |
| [Learning paths](https://electrochematlas.github.io/paths/) | Follow structured sequences of connected lessons. |
| [Reactions](https://electrochematlas.github.io/reactions/) and [Molecular mechanisms](https://electrochematlas.github.io/mechanism-library/) | Explore balanced reactions, formal pathways, competing processes and selectivity. |
| [Interactive workbench](https://electrochematlas.github.io/explore/) | Change model parameters, visualize predicted responses and export numerical results. |
| [Virtual laboratory](https://electrochematlas.github.io/virtual-lab/) and [Advanced experiments](https://electrochematlas.github.io/advanced-lab/) | Conduct synthetic teaching experiments and investigate measurement artifacts. |
| [Laboratory protocols](https://electrochematlas.github.io/lab/) | Learn experimental principles, calibration, controls and interpretation. |
| [Materials](https://electrochematlas.github.io/materials/) and [Surface explorer](https://electrochematlas.github.io/surface-explorer/) | Examine electrode materials, ideal crystallographic surfaces and interfacial chemistry. |
| [Characterization](https://electrochematlas.github.io/characterization/) | Explore spectroscopy, diffraction, microscopy and analytical measurement techniques. |
| [Research workspace](https://electrochematlas.github.io/research/) | Import, process, visualize and analyze supported experimental data locally, with explicit units and documented transformations. |
| [Reference](https://electrochematlas.github.io/reference/) and [Knowledge map](https://electrochematlas.github.io/knowledge-map/) | Find definitions, equations, scientific references and connections between concepts. |

## Scientific approach

The Atlas emphasizes physical understanding, explicit assumptions, consistent units, balanced equations, reproducible calculations and the distinction between observations and interpretation. Original scientific diagrams and interactive models connect theory with measurement and experimental controls.

Simulations and synthetic datasets are educational demonstrations, not experimental measurements or universal mechanistic predictions. Scientific content and specialized analysis methods remain subject to independent review. Laboratory protocols are educational guides, not approved laboratory operating procedures. Consult the [scientific review register](https://electrochematlas.github.io/audit/) for scientific scope and limitations.

## Access and privacy

The Atlas runs in modern desktop and mobile browsers without an account. It can be installed as a progressive web app on supported devices and used offline after its initial download. A [standalone HTML edition](https://electrochematlas.github.io/offline.html) is also available.

Calculations and supported experimental data processing take place locally in the browser. The application does not automatically transmit experimental data to a server. Local browser storage is not a permanent backup; export important data and projects explicitly.

## Run locally

Requires Node.js 22 or later, npm and Python 3 for the local server. No npm dependencies are required.

```sh
npm ci
npm run build
npm run serve
```

Open [http://localhost:8000/](http://localhost:8000/). The build generates the static website in `dist/` and a standalone HTML edition.

To check the code and run automated tests:

```sh
npm run check
npm test
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution and scientific presentation guidelines.

## Creator and citation

**Project creator and maintainer:** [Dr. Pouya Hosseini](https://drpouyahosseini.github.io/)

Suggested citation: Pouya Hosseini (project creator and maintainer), with ElectroChem Atlas contributors, *ElectroChem Atlas*, https://electrochematlas.github.io/. See [CITATION.cff](CITATION.cff) for citation metadata. Cite original scientific publications separately where relevant.

ElectroChem Atlas is an independent project. No institutional affiliation or endorsement is implied.

## Rights and licensing

The Atlas uses a mixed-rights licensing model. Legacy software is distributed under [MIT](LICENSE), and legacy educational content under [CC BY 4.0](LICENSE-CONTENT.md), subject to their respective terms. Separately designated original material and brand assets are reserved to the extent rights are held, with permission for ordinary official-app use.

Existing grants, contributor credits and statutory exceptions remain unaffected. See [RIGHTS.md](RIGHTS.md) and [LICENSING.md](LICENSING.md) for the applicable scope.
