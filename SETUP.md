# Setup

```bash
git pull
npm test
node bin/doctor.js path/to/project
```

## Release
1. Bump `version` in `package.json` through a PR.
2. `gh release create vX.Y.Z --generate-notes`
3. Optional: `npm publish --access public` (the unscoped name `threejs-doctor` belongs to someone else)
