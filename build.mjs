// Builds image/alpine.erofs, packages/<name>.tar, index.json and SOURCES.md, all inside unkernel (no Docker, no root).
//   npm install && npm run build
// Needs a network: packages come from Alpine's own mirror, which keeps only the newest build of each. So a rebuild may
// give newer versions; the committed files, listed in index.json, are what a release serves.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createKernel, directBackend, fetchDistro, nodeFs } from 'unkernel/node';

const UNKERNEL = JSON.parse(readFileSync('package.json', 'utf8')).dependencies.unkernel;
/** In the image, besides unkernel's own Alpine image. */
const IN_IMAGE = 'bash git nano less make tree coreutils diffutils findutils grep sed';
/** Each package a page may add after the boot: its name here, and Alpine's. */
const PACKAGES = { jq: 'jq', tmux: 'tmux', sqlite: 'sqlite', python: 'python3', vim: 'vim' };
/** jsDelivr serves files up to 20 MB from a GitHub repository. */
const LIMIT = 20_000_000;

const sha256 = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');
const distro = await fetchDistro('alpine');
/** A fresh machine; `sh` runs a script in it as root and gives its output. */
async function machine(image, mounts = {}) {
  const vm = await createKernel({ distro: image, net: directBackend(), memoryMiB: 2048, mounts });
  return { vm, sh: async (script) => { const r = await vm.exec('sh', ['-ec', script], { user: 'root' }); if (r.exitCode !== 0) throw new Error(`status ${r.exitCode}: ${script}\n${r.stdout}${r.stderr}`); return r.stdout; } };
}
/** "name|version|license|origin|aports commit|url" of installed packages. */
const FACTS = `apk query --installed --format json --fields name,version,license,origin,commit,url '*'`;

for (const d of ['image', 'packages']) { rmSync(d, { recursive: true, force: true }); mkdirSync(d); }

// ---- the image: install, copy the root without unkernel's own layer (the SDK brings it), pack it
{
  const { vm, sh } = await machine(distro, { '/out': nodeFs('image') });
  await sh(`apk add ${IN_IMAGE}`);
  writeFileSync('.facts.json', await sh(FACTS));
  await sh(`mkdir /tmp/r; for d in bin etc home lib media mnt opt root sbin srv usr var; do cp -a /$d /tmp/r/; done
cd /tmp/r; mkdir -p dev proc sys run tmp data; chmod 1777 tmp; rm -rf var/cache/apk/* var/log/apk.log
cd /run/kw-lower/kw/layer; find . -type f -o -type l | while read -r f; do rm -f "/tmp/r/$f"; done
cat /etc/kw-apk-lazy >> /etc/apk/repositories; apk update; apk add erofs-utils
mkfs.erofs -L kwroot -zlz4hc,12 -C65536 -Efragments,ztailpacking /tmp/alpine.erofs /tmp/r; cp /tmp/alpine.erofs /out/`);
  vm.stop();
  // unkernel's distro header (its guest/lib/image.sh), in the bytes erofs leaves free: fetch the whole image at once.
  const file = 'image/alpine.erofs', bytes = readFileSync(file), head = Buffer.alloc(128);
  if (bytes.subarray(0, 1024).some((b) => b)) throw new Error('no room for the header');
  head.write('KWDISTRO', 0); head.writeUInt32LE(1, 8); head.writeUInt32LE(128, 12); head.writeBigUInt64LE(BigInt(bytes.length), 16); head.writeBigUInt64LE(BigInt(bytes.length), 24);
  head.write('alpine', 32); head.write(`unkernel-pkgs-${createHash('sha256').update(bytes).digest('hex').slice(0, 16)}`, 64);
  head.copy(bytes, 0); writeFileSync(file, bytes);
}

// ---- the packages: what each needs on top of the image, as Alpine signed it, in one tar
const index = { unkernel: UNKERNEL, image: { file: 'image/alpine.erofs' }, packages: {} };
const facts = new Map(JSON.parse(readFileSync('.facts.json', 'utf8')).map((p) => [p.name, p])); rmSync('.facts.json');
for (const [name, alpine] of Object.entries(PACKAGES)) {
  const { vm, sh } = await machine('image/alpine.erofs', { '/out': nodeFs('packages') });
  await sh(`cat /etc/kw-apk-lazy >> /etc/apk/repositories; apk update; apk info | sort > /tmp/before; apk add ${alpine}
apk info | sort > /tmp/after; mkdir /tmp/p; cd /tmp/p; apk fetch $(comm -13 /tmp/before /tmp/after)
tar cf /tmp/${name}.tar *.apk; cp /tmp/${name}.tar /out/`);
  const files = (await sh('ls /tmp/p')).trim().split('\n');
  for (const p of JSON.parse(await sh(FACTS))) if (!facts.has(p.name)) facts.set(p.name, p);
  vm.stop();
  index.packages[name] = { file: `packages/${name}.tar`, contains: files };
}
for (const e of [index.image, ...Object.values(index.packages)]) {
  e.size = statSync(e.file).size; e.sha256 = sha256(e.file);
  if (e.size > LIMIT) throw new Error(`${e.file} is ${e.size} bytes: more than jsDelivr serves`);
}
writeFileSync('index.json', `${JSON.stringify(index, null, 2)}\n`);

const rows = [...facts.values()].sort((a, b) => a.name.localeCompare(b.name)).map((p) => `| ${p.name} | ${p.version} | ${p.license} | [${p.origin ?? p.name}](https://gitlab.alpinelinux.org/alpine/aports/-/tree/${p.commit ?? 'master'}/) | ${p.url ?? ''} |`);
writeFileSync('SOURCES.md', `# Sources and licences

Written by \`build.mjs\`. The image and the packages hold unmodified Alpine Linux packages, each under its own licence.
"Recipe" is Alpine's build recipe at the commit the package was built from: it names the source it was built from and
holds Alpine's patches. Alpine keeps the source archives at <https://distfiles.alpinelinux.org/>.

The image starts from unkernel's Alpine image (${UNKERNEL}); its additions and their source are at
<https://github.com/pithings/unkernel> (GPL-2.0-or-later).

| Package | Version | Licence | Recipe | Project |
| --- | --- | --- | --- | --- |
${rows.join('\n')}
`);
console.log(readdirSync('packages').map((f) => `${f} ${(statSync(`packages/${f}`).size / 1e6).toFixed(1)} MB`).join('\n'), `\nimage ${(index.image.size / 1e6).toFixed(1)} MB`);
process.exit(0);
