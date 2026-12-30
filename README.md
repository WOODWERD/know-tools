# Know Tools

**How to use KNIPEX hand tools correctly, for people and AI agents.**

Each guide says what the tool and its parts are for, takes you through the jobs step by step, and names what to avoid. Every spec has a source, and anything nobody could confirm is listed as unknown.

**[Open the guides](https://woodwerd.github.io/know-tools/)**

## What is in it

| Part number   | Tool                                                 | Jobs, step by step |
| ------------- | ---------------------------------------------------- | ------------------ |
| 97 72 180     | Crimping Pliers for Wire Ferrules                    |                    |
| 97 53 04      | Self-Adjusting Crimping Pliers for Wire Ferrules     |                    |
| 78 61 125     | Electronic Super Knips                               | 5                  |
| 78 61 150     | Slim Knips Precision Cutters                         | 2                  |
| 34 22 130 ESD | Precision Electronics Gripping Pliers                | 2                  |
| 12 52 195     | PreciStrip16 Automatic Wire Stripper                 |                    |
| 16 20 50 SB   | Folding Knife for Electricians                       | 6                  |
| 16 30 135 SB  | Cable Stripping Tool                                 | 2                  |
| 08 22 185 S01 | Needle-Nose Combination Pliers, 2026 Limited Edition | 8                  |

There is also a page on KNIPEXTEND handle clips, a comparison of the two ferrule crimpers, and a wire reference: ferrule colors, wire gauges, house circuits, wire colors and voltage drop.

## Use it with an AI agent

Give your assistant these two links, or press **Copy data for an AI agent** on the page:

- Rules: `https://woodwerd.github.io/know-tools/AGENTS.md`
- Data: `https://woodwerd.github.io/know-tools/knipex-tools.json`

The rules tell it to name a source for every number, say when something isn't known, and stop at live work.

## Where the facts come from

- **KNIPEX's own pages, datasheets and videos** for specs, plus trade and safety sources for technique. Each fact links to its source.
- **Our own tools**, for markings read off the handles.
- **Common trade practice** where no source backs a step. Those are marked "practice".

The words and drawings are ours. No text, photos or logos from KNIPEX or anyone else are included.

## Fix or add something

Open an issue with the part number, what should change, and a link to a source. For a new tool, the steps are at the end of [AGENTS.md](site/AGENTS.md).

To work on it, run `npm run serve` and open http://localhost:8153. Run `npm test` before you send a change. It needs Node 22 and nothing installed.

## Repository layout

| Path                     | What                                                   |
| ------------------------ | ------------------------------------------------------ |
| `site/`                  | The page. This folder is what GitHub Pages publishes.  |
| `site/knipex-tools.json` | All the guides. Edit this to change the page.          |
| `site/AGENTS.md`         | Rules and field guide for AI agents.                   |
| `site/pics.js`           | Two pictures per entry: the tool, and the job it does. |
| `site/figs.js`           | The drawings, keyed by the ids in the data.            |
| `site/anim.js`           | The 3D ferrule crimp.                                  |
| `test/`                  | Checks on the data, the drawings and the versions.     |

## License

© 2026 WOODWERD LLC.

- **Guides, data and drawings:** [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt). Credit WOODWERD, and share your changes under the same license.
- **Code:** [GNU AGPL 3.0](LICENSE) only.
- **Others' work:** three.js r128 ([MIT](LICENSES/three.js-MIT.txt)), and the fonts Inter and JetBrains Mono (Open Font License, in `site/fonts/`).

This is an independent guide, not affiliated with or endorsed by KNIPEX. KNIPEX and its product names are trademarks of their owner, used here only to say which tool each guide is about. The licenses don't cover the WOODWERD mark.

Provided as is, with no warranty. Follow the maker's instructions and your local code.
