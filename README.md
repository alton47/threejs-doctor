```text
 _____ _                      _       ____             _
|_   _| |__  _ __ ___  ___   (_)___  |  _ \  ___   ___| |_ ___  _ __
  | | | '_ \| '__/ _ \/ _ \  | / __| | | | |/ _ \ / __| __/ _ \| '__|
  | | | | | | | |  __/  __/  | \__ \ | |_| | (_) | (__| || (_) | |
  |_| |_| |_|_|  \___|\___| _/ |___/ |____/ \___/ \___|\__\___/|_|
                           |__/
```

**Find outdated three.js code in seconds.** Humans and coding agents both write APIs that three.js removed. This finds them, and fixes the safe ones.

## Use
```bash
npx github:alton47/threejs-doctor .          # scan
npx github:alton47/threejs-doctor . --fix    # apply safe renames (commit first)
npx github:alton47/threejs-doctor --list     # show every rule
```

| Flag | Effect |
| --- | --- |
| `--target r180` | Override the detected three version |
| `--json` | Machine-readable output |
| `--fix` | Rewrite safe renames, then rescan |

Exit code: `0` healthy, `1` problems, `2` error. Add `// doctor-ignore` to skip a line.

## How it works
It reads your `three` version, then runs pattern rules from [`src/rules`](src/rules). It is not a parser: it can match inside comments or strings, and `since` versions are a guide. Confirm with the [Migration Guide](https://github.com/mrdoob/three.js/wiki/Migration-Guide).

Companion to [threejs-skills](https://github.com/alton47/threejs-skills). Not affiliated with three.js. MIT © Allan Alton
