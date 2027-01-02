# engineeringification
Tools, demos and project pages from the Engineeringification work on digital-engineering education.

Site: https://david-i-schwartz.github.io/engineeringification/

### AI

- [`classic-ai/`](https://david-i-schwartz.github.io/engineeringification/classic-ai/): CAI, Classic AI
- [`all-the-ls/`](https://david-i-schwartz.github.io/engineeringification/all-the-ls/): LS, All the Ls
- [`vibe-coding/`](https://david-i-schwartz.github.io/engineeringification/vibe-coding/): VIBE, Vibe Coding
- [`many-lenses/`](https://david-i-schwartz.github.io/engineeringification/many-lenses/): LENS, Many Lenses

### Digital Engineering

- [`digital-twins/`](https://david-i-schwartz.github.io/engineeringification/digital-twins/): DTWIN, Digital Engineering and Digital Twins

### Engineering

- [`siggraph-guide/`](https://david-i-schwartz.github.io/engineeringification/siggraph-guide/): SIGG, Finding Your Way in SIGGRAPH
- [`digital-twins/`](https://david-i-schwartz.github.io/engineeringification/digital-twins/): DTWIN, Digital Engineering and Digital Twins
- [`xr-tutorial/`](https://david-i-schwartz.github.io/engineeringification/xr-tutorial/): XRT, XR Tutorial
- [`data-visualization/`](https://david-i-schwartz.github.io/engineeringification/data-visualization/): DVIZ, Data Visualization Tutorial
- [`intro-to-robotics/`](https://david-i-schwartz.github.io/engineeringification/intro-to-robotics/): ROBO, Intro to Robotics

### Formulas

- [`formula-tables/`](https://david-i-schwartz.github.io/engineeringification/formula-tables/): OFT, Open Formula Tables

### Game Physics

- [`game-physics/`](https://david-i-schwartz.github.io/engineeringification/game-physics/): GPHYS, Game Physics Tutorial

### Graphics

- [`graphics-tutorial/`](https://david-i-schwartz.github.io/engineeringification/graphics-tutorial/): GRAPH, Graphics Tutorial
- [`from-your-eye-to-a-pixel/`](https://david-i-schwartz.github.io/engineeringification/from-your-eye-to-a-pixel/): EYE, From Your Eye to a Pixel
- [`light-and-materials/`](https://david-i-schwartz.github.io/engineeringification/light-and-materials/): LMAT, Light and Materials
- [`siggraph-guide/`](https://david-i-schwartz.github.io/engineeringification/siggraph-guide/): SIGG, Finding Your Way in SIGGRAPH
- [`xr-tutorial/`](https://david-i-schwartz.github.io/engineeringification/xr-tutorial/): XRT, XR Tutorial
- [`data-visualization/`](https://david-i-schwartz.github.io/engineeringification/data-visualization/): DVIZ, Data Visualization Tutorial

### Mechanics

- [`mechanics-lab/`](https://david-i-schwartz.github.io/engineeringification/mechanics-lab/): MOT, Mechanics Overlay Tutorial
- [`mechanics-lab-engines/`](https://david-i-schwartz.github.io/engineeringification/mechanics-lab-engines/): MOTE, Mechanics Overlay Tutorial, Engines Edition
- [`continuum-mechanics/`](https://david-i-schwartz.github.io/engineeringification/continuum-mechanics/): CONTM, Continuum Mechanics Tutorial
- [`strength-of-materials/`](https://david-i-schwartz.github.io/engineeringification/strength-of-materials/): STREN, Strength of Materials Tutorial
- [`fluids/`](https://david-i-schwartz.github.io/engineeringification/fluids/): FLUID, Fluids Tutorial

## How it works

- `src/` holds the published copy of each tool, one HTML file each. `site.json` lists them.
- `node tools/cli.js site site.json .` builds a folder for each tool: the tool (`index.html`), Home Screen icons, `manifest.webmanifest`, and `sw.js`, an offline helper. It also builds the front page, this README, and a `sw.js` at the top, which saves every tool from one visit to the front page.
- To add, update or remove a tool, follow `AGENTS.md`. It's written for any AI assistant or person. The rules every tool follows are in `HOUSE-RULES.md`.

## License

The code in this repository is licensed under the GNU General Public License v3.0 (see `LICENSE`). Anything the tools credit to others keeps its own terms.
