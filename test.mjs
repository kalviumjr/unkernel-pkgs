// Boots the committed image with no network, adds each package from its tar, and runs it.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createKernel } from 'unkernel/node';
const index = JSON.parse(readFileSync('index.json', 'utf8'));
const USE = { jq: `echo '{"a":7}' | jq .a`, tmux: 'tmux -V', sqlite: `sqlite3 :memory: 'select 3+4'`, python: 'python3 -c "print(3+4)"', vim: 'vim --version | head -1' };
for (const e of [index.image, ...Object.values(index.packages)]) if (createHash('sha256').update(readFileSync(e.file)).digest('hex') !== e.sha256) throw new Error(`${e.file} is not the one in index.json`);
for (const [name, p] of Object.entries(index.packages)) {
  const vm = await createKernel({ distro: index.image.file, memoryMiB: 512 }); await vm.exec('true');
  const t = performance.now(), r = await vm.exec('sh', ['-ec', 'mkdir /tmp/p; cd /tmp/p; tar xf -; apk add --no-network --repositories-file /dev/null ./*.apk'], { user: 'root', input: readFileSync(p.file) });
  const ms = performance.now() - t, u = await vm.exec('sh', ['-c', USE[name]]);
  if (r.exitCode !== 0 || u.exitCode !== 0) throw new Error(`${name}: ${r.stdout}${r.stderr}${u.stderr}`);
  console.log(`ok ${name}: added in ${(ms / 1000).toFixed(1)} s, says ${u.stdout.trim()}`); vm.stop();
}
process.exit(0);
