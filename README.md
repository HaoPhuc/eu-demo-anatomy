# EU-DEMO interactive anatomy

Run `npm ci` and `npm run build` with Node 22 or later. Then open `dist/EU-DEMO.html` in a WebGL-enabled browser for the single-file edition, or `dist/index.html` beside its files. No server is needed. The model, fonts and Three.js are local. Source links, speech recognition and optional hand tracking can need a network or browser permissions.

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

Edit data.js, machine.js, config.js, machine.css, checks/machine.js and the title, icon and name in page/. The viewer comes from [Fusion Anatomy frame](https://github.com/HaoPhuc/fusion-anatomy-frame) 2.0.0, pinned with its hash in package-lock.json. The hub folder contains the catalogue entry and pictures.

| Command | Runs |
| --- | --- |
| `npm run check` | data, shared features, offline copy and smoke tests |
| `npm run release` | the same with no draft value allowed, plus the full layout gate |
| `npm run check -- parity` | one suite: `data`, `parity`, `offline`, `smoke` or `gate` |
| `npx fusion-frame pictures eu-demo` | the hub pictures; needs Python with Pillow |

Checks need Node 22 or later and Chrome or Edge. Results go to `out/`. On Windows, `$env:CHECK_FLAGS = '--use-angle=d3d11'` makes them use the graphics card.
