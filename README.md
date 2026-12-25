# unkernel-pkgs

A small Linux for teaching in the browser, on [unkernel](https://github.com/pithings/unkernel): an Alpine image with
bash, Git and nano, and extra packages a page can add with no network.

`main` holds the scripts. The built files are in each version's tag:

| File | What |
| --- | --- |
| `image/alpine.erofs` | The image: unkernel's Alpine image with bash, Git, nano, less, make, tree and the GNU tools |
| `packages/<name>.tar` | Alpine's own signed packages for `jq`, `tmux`, `sqlite`, `python` or `vim`: what each needs on top of the image |
| `index.json` | Each file's size and SHA-256, and the unkernel version it was built with |
| `SOURCES.md` | Every package's version, licence and source |

## Use it

```js
import { createKernel } from 'https://unpkg.com/unkernel@0.3.0-261211-8c60aa6/dist/web.mjs';
const BASE = 'https://cdn.jsdelivr.net/gh/kalviumjr/unkernel-pkgs@v1.0.0/';
const vm = await createKernel({ distro: `${BASE}image/alpine.erofs` });

const tar = new Uint8Array(await (await fetch(`${BASE}packages/sqlite.tar`)).arrayBuffer());
await vm.exec('sh', ['-ec', 'mkdir /tmp/p; cd /tmp/p; tar xf -; apk add --no-network --repositories-file /dev/null ./*.apk'], { user: 'root', input: tar });
```

## Build and release

`npm install && npm run build && npm test` builds here (Node 24; no Docker, no root: it all runs inside unkernel).

To release, run the **Release** workflow with a new version. It builds, tests and commits the files to the tag `v<version>`.
A version is never replaced. Files must stay under 20 MB, the most jsDelivr serves from GitHub.

To add a package, add it to `PACKAGES` in `build.mjs` and a line that uses it to `test.mjs`.
