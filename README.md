```text
████████╗██╗  ██╗██████╗ ███████╗███████╗     ██╗███████╗
╚══██╔══╝██║  ██║██╔══██╗██╔════╝██╔════╝     ██║██╔════╝
   ██║   ███████║██████╔╝█████╗  █████╗       ██║███████╗
   ██║   ██╔══██║██╔══██╗██╔══╝  ██╔══╝  ██   ██║╚════██║
   ██║   ██║  ██║██║  ██║███████╗███████╗╚█████╔╝███████║
   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚══════╝ ╚════╝ ╚══════╝

██████╗  ██████╗  ██████╗████████╗ ██████╗ ██████╗
██╔══██╗██╔═══██╗██╔════╝╚══██╔══╝██╔═══██╗██╔══██╗
██║  ██║██║   ██║██║        ██║   ██║   ██║██████╔╝
██║  ██║██║   ██║██║        ██║   ██║   ██║██╔══██╗
██████╔╝╚██████╔╝╚██████╗   ██║   ╚██████╔╝██║  ██║
╚═════╝  ╚═════╝  ╚═════╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝

──●────●────●────●────●────●────●────●────●────●──

Scan • Explain • Fix
Renderer → Geometry → Colour → Loaders → Lights → more...
```

# threejs-doctor

[![verify](https://github.com/alton47/threejs-doctor/actions/workflows/verify.yml/badge.svg)](https://github.com/alton47/threejs-doctor/actions/workflows/verify.yml)
![node](https://img.shields.io/badge/node-%3E%3D20-339933)
![dependencies](https://img.shields.io/badge/runtime%20deps-0-blue)
[![MIT](https://img.shields.io/badge/license-MIT-yellow)](LICENSE)

**Your three.js code has expired APIs. Find them in seconds.**
Tutorials, old projects and coding agents all write three.js that has since changed. This points at the line, says what to use, and fixes the safe renames.

[Quick start](#quick-start) · [Example](#example) · [Options](#options) · [CI](#use-in-ci) · [Limits](#limits) · [Contributing](#contributing)

## Quick start

No install and no npm account. You need Node 20+.

```bash
npx github:alton47/threejs-doctor .
```

Or keep it in a project:

```bash
npm install --save-dev github:alton47/threejs-doctor
npx threejs-doctor src
```

## Example

`src/scene.js`:

```js
import * as THREE from 'three';

renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.sRGBEncoding;
const box = new THREE.BoxBufferGeometry(1, 1, 1);
const clock = new THREE.Clock();
```

```console
$ npx github:alton47/threejs-doctor src
src/scene.js:3  r186  PCFSoftShadowMap is outdated: use PCFShadowMap
src/scene.js:4  r152  use renderer.outputColorSpace
src/scene.js:4  r152  sRGBEncoding is outdated: use SRGBColorSpace
src/scene.js:5  r154  BoxBufferGeometry is outdated: use BoxGeometry
src/scene.js:6  r183  Clock is outdated: use Timer (call update() each frame)

5 problem(s) found.
```

Run it with `--fix` and lines 3 and 5 are rewritten. The other three need a human, because the code around them has to change too.

```diff
- renderer.shadowMap.type = THREE.PCFSoftShadowMap;
+ renderer.shadowMap.type = THREE.PCFShadowMap;
- const box = new THREE.BoxBufferGeometry(1, 1, 1);
+ const box = new THREE.BoxGeometry(1, 1, 1);
```

## Options

| Command | What it does |
| --- | --- |
| `threejs-doctor [path]` | Scan a file or folder (default `.`) |
| `--fix` | Apply safe renames, then rescan |
| `--target r170` | Check against a chosen release |
| `--json` | Machine-readable findings |
| `--list` | Print every rule |
| `-h`, `--help` | Usage |

| Exit code | Meaning |
| --- | --- |
| `0` | Healthy |
| `1` | Problems found |
| `2` | The tool could not run |

The target release comes from `three` in the nearest `package.json`. If none is found, every rule runs.

Silence one line with `// doctor-ignore`.

## Use in CI

```yaml
name: three-health
on: pull_request
jobs:
  doctor:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npx --yes github:alton47/threejs-doctor .
```

## Use with a coding agent

Paste this into your agent:

> Run `npx github:alton47/threejs-doctor . --json`, fix every finding, and run it again until it exits 0.

Pair it with [threejs-skills](https://github.com/alton47/threejs-skills): the skills help the agent write current code, the doctor checks it.

## Limits

- It matches patterns, not syntax trees, so comments and strings can be flagged.
- `--fix` renames whole words in a matching file. **Commit first and read the diff.**
- `since` versions are a guide. Confirm with the [Migration Guide](https://github.com/mrdoob/three.js/wiki/Migration-Guide).
- The rule set is a subset. A healthy result does not prove the code is current.
- `.jsx`, `.tsx`, `.vue`, `.svelte` and `.html` are scanned. `node_modules`, `dist`, `build` and dot-folders are skipped.

## How it works

```text
bin/doctor.js  →  src/run.js  →  walk files  →  src/rules/*.js  →  scan / fix  →  report
```

## Contributing

The easiest first PR is a new rule: **one file**.

```js
// src/rules/get-inverse.js
import { text } from '../rule.js';

export default {
  id: 'get-inverse',
  since: 123,
  message: 'use copy(m).invert()',
  pattern: text('\\.getInverse\\('),
  example: 'm.getInverse(',
};
```

1. Fork, clone, and branch: `git switch -c feat/rule-name`.
2. Add the file. The test suite checks that it matches its `example`.
3. Add `fix: ['Old', 'New']` only for a pure rename.
4. Run `npm test`.
5. Open a PR with a link that proves the API changed. `verify` must pass.

Found a false positive? [Open an issue](https://github.com/alton47/threejs-doctor/issues/new/choose) with the line of code. See also [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md), [SETUP.md](SETUP.md) and [SECURITY.md](SECURITY.md).

## License

MIT © [Allan Alton](https://github.com/alton47). Community project, not affiliated with three.js.
