# EU-DEMO interactive anatomy

Open **EU-DEMO.html** in a WebGL-enabled browser for the single-file edition, or open **index.html** beside its source files. No server, install or build step is required. The model, fonts and Three.js are local. Source links, speech recognition and optional hand tracking can need a network or browser permissions.

This study depicts the 2025 low-aspect-ratio European demonstration tokamak concept. It groups 188 selectable pieces into 12 component families. Counts include schematic access routes and modelling sectors. Reference only. No assembly procedure, capacity guarantee or engineering clearance is implied.

## Explore

- Drag to rotate, scroll to zoom, or use Pan. Home restores the framing. Cutaway opens or restores the near sectors. H toggles the vessel. Switch off Plasma to see the first wall.
- Select a part to read its record. Search with /, then double-click a piece or press I to inspect. Cycle through repeated pieces with the arrows.
- E explodes the machine. Adjust Spread or press T while inspecting a supported part. Select **Take a cassette apart** to open the worked example. Click a sub-part to keep its sheet. Esc backs out one level. Close pinned sheets explicitly.
- Copy link preserves the study state in the address. For local files, send the HTML separately and reuse the hash on the receiving computer.
- Run guide follows the projected pulse. Lawson compares published shots on other devices. Install offers a printable reference and CSV of drawn interfaces. Documentation downloads the component guide.
- The four appearances are Colour, Greyscale, Blueprint and Hologram. On a phone scroll down to read the record and tap Diagram to return.

## Evidence and limits

The nine-source ledger is in data.js and in Sources. The Coleman et al. 2024 proposal in Table 6 (S1, published 2025) sets the 8.60 m scale. Mazzone et al. (S4) identify the long-leg divertor as the 2025 baseline. Three cassettes per 22.5° sector give 48. The ceramic blanket model in S5 is one candidate. Its power assumption differs by 1 MW from S1. The magnets use S2, S3, S7 and S8 component studies and S9 supplies spacing and access concepts. S6 supplies only the experimental comparison points.

The PF packs use published coordinates and sizes. The D-shaped plasma uses 95% flux values as proxies for its outline. Glow is illustrative. Vessel profiles, port allocation, internal subdivisions, fastener geometry, offsets and separation sequences are schematic. The cryostat, full plant, pipes, welds and many supports are omitted. Awaiting owner data marks unknowns. Angle labels are local model coordinates.

## Files and checks

Edit the device slots in data.js, machine.js, config.js, machine.css, checks/machine.js and the two marked blocks in index.html. Shared code is in frame/. The hub folder contains a local catalogue entry and render helper. The static viewer is standalone.

Run these commands from this directory in PowerShell with Node and Chrome or Edge. Run browser suites serially. The hub renderer also needs Python and Pillow.

```powershell
node checks/frame.mjs --release
node checks/check-data.mjs frame/data-kit.js data.js --cite-file index.html --release
node checks/pack.mjs EU-DEMO.html
Copy-Item EU-DEMO.html offline.html
node checks/check.mjs . checks/smoke.json out/smoke
node checks/check.mjs . checks/parity.json out/parity
node checks/check.mjs . checks/offline.json out/offline
node checks/gate/matrix.mjs --states checks/states.json | Set-Content -Encoding utf8NoBOM out/gate.json
node checks/check.mjs . out/gate.json out/gate
node hub/render.mjs eu-demo
```

<!-- fusion-anatomy-machines:start -->
## All Fusion Anatomy machines

This repository is one machine in the [Fusion Anatomy Hub](https://github.com/HaoPhuc/fusion-anatomy-hub). Shared viewer code lives in [fusion-anatomy-frame](https://github.com/HaoPhuc/fusion-anatomy-frame), and the build skill is [fusion-machine-anatomy](https://github.com/HaoPhuc/fusion-machine-anatomy).

- [C-2W](https://github.com/HaoPhuc/c-2w-anatomy)
- [DIII-D](https://github.com/HaoPhuc/diii-d-anatomy)
- **[EU-DEMO](https://github.com/HaoPhuc/eu-demo-anatomy) (this repository)**
- [FuZE](https://github.com/HaoPhuc/fuze-anatomy)
- [GDT](https://github.com/HaoPhuc/gdt-anatomy)
- [ITER](https://github.com/HaoPhuc/iter-anatomy)
- [JET](https://github.com/HaoPhuc/jet-anatomy)
- [JT-60SA](https://github.com/HaoPhuc/jt-60sa-anatomy)
- [LHD](https://github.com/HaoPhuc/lhd-anatomy)
- [Magnum-PSI](https://github.com/HaoPhuc/magnum-psi-anatomy)
- [MAST Upgrade](https://github.com/HaoPhuc/mast-u-anatomy)
- [MinimaK SPM1](https://github.com/HaoPhuc/minimak-spm1-anatomy)
- [NIF](https://github.com/HaoPhuc/nif-anatomy)
- [OMEGA](https://github.com/HaoPhuc/omega-anatomy)
- [Polaris](https://github.com/HaoPhuc/polaris-anatomy)
- [RFX-mod](https://github.com/HaoPhuc/rfx-mod-anatomy)
- [SPARC](https://github.com/HaoPhuc/sparc-anatomy)
- [SSPX](https://github.com/HaoPhuc/sspx-anatomy)
- [STEP](https://github.com/HaoPhuc/step-anatomy)
- [Wendelstein 7-X](https://github.com/HaoPhuc/wendelstein-7x-anatomy)
- [WEST](https://github.com/HaoPhuc/west-tokamak-anatomy)
- [Z Machine](https://github.com/HaoPhuc/z-machine-anatomy)
- [ZETA](https://github.com/HaoPhuc/zeta-anatomy)

<!-- fusion-anatomy-machines:end -->
