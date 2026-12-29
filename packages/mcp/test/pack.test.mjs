import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, parse } from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import * as tar from 'tar';

test('server lists 14 tools with annotations over stdio', async () => {
  const p = spawn(process.execPath, ['dist/server.mjs'], { env: { ...process.env, APPRUA_URL: 'https://x', APPRUA_TOKEN: 't' } });
  const send = (m) => p.stdin.write(JSON.stringify(m) + '\n');
  let buf = '';
  const tools = await new Promise((resolve, reject) => {
    p.stdout.on('data', (d) => {
      buf += d; for (const line of buf.split('\n').slice(0, -1)) {
        const m = JSON.parse(line);
        if (m.id === 1) { send({ jsonrpc: '2.0', method: 'notifications/initialized' }); send({ jsonrpc: '2.0', id: 2, method: 'tools/list' }); }
        if (m.id === 2) resolve(m.result.tools);
      }
      buf = buf.split('\n').at(-1);
    });
    setTimeout(() => reject(new Error('timeout')), 10000);
    send({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } } });
  });
  p.kill();
  const by = Object.fromEntries(tools.map((t) => [t.name, t]));
  assert.equal(tools.length, 14);
  assert.equal(by.stop_app.annotations.destructiveHint, true);
  assert.equal(by.archive_app.annotations.destructiveHint, true);
  assert.equal(by.list_my_apps.annotations.readOnlyHint, true);
  assert.match(by.publish_app.description, /confirm/i);
});

/** One entry of a tar archive, written by hand (tar itself would not make the hostile ones). */
function entry(name, { type = '0', link = '', body = '' } = {}) {
  const h = Buffer.alloc(512);
  h.write(name, 0); h.write('0000644\0', 100); h.write('0000000\0', 108); h.write('0000000\0', 116);
  h.write(body.length.toString(8).padStart(11, '0') + '\0', 124); h.write('00000000000\0', 136);
  h.write('        ', 148); h.write(type, 156); h.write(link, 157); h.write('ustar\0' + '00', 257);
  h.write(h.reduce((a, b) => a + b, 0).toString(8).padStart(6, '0') + '\0 ', 148);
  return Buffer.concat([h, Buffer.from(body), Buffer.alloc((512 - (body.length % 512)) % 512)]);
}

test('downloading the code of an app: links in the archive are left out, nothing lands outside the folder', async () => {
  const { unpackFolder } = await import('./pack-under-test.mjs');
  const d = mkdtempSync(join(tmpdir(), 'un-'));
  mkdirSync(join(d, 'dest')); mkdirSync(join(d, 'outside'));
  const arc = join(d, 'a.tar');
  writeFileSync(arc, Buffer.concat([entry('a.txt', { body: 'hello' }), entry('evil', { type: '2', link: '../outside' }),
    entry('evil/x.txt', { body: 'bad' }), Buffer.alloc(1024)]));
  await unpackFolder(arc, join(d, 'dest'));
  assert.equal(readFileSync(join(d, 'dest/a.txt'), 'utf8'), 'hello');
  assert.equal(existsSync(join(d, 'outside/x.txt')), false);
  writeFileSync(arc, Buffer.concat([entry('../outside/y.txt', { body: 'bad' }), Buffer.alloc(1024)]));
  await assert.rejects(unpackFolder(arc, join(d, 'dest')));
  assert.equal(existsSync(join(d, 'outside/y.txt')), false);
});

test('an old Node.js: the connector stops with a sentence that says what to do', () => {
  const old = 'data:text/javascript,' + encodeURIComponent("Object.defineProperty(process,'versions',{value:{...process.versions,node:'20.19.0'}})");
  const r = spawnSync(process.execPath, ['--import', old, 'dist/server.mjs'], { encoding: 'utf8', env: { ...process.env, APPRUA_URL: 'https://x', APPRUA_TOKEN: 't' }, input: '', timeout: 20000 });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /needs Node\.js 22 or newer \(this is 20\.19\.0\)/);
});

test('packing respects .gitignore and always-excluded paths', async () => {
  const { listPublishable } = await import('./pack-under-test.mjs');
  const d = mkdtempSync(join(tmpdir(), 'pk-'));
  for (const f of ['index.html', 'src/app.js', 'node_modules/x/i.js', '.env', '.env.example', 'secret.txt', '.git/HEAD', '.apprua.json'])
    { mkdirSync(join(d, f, '..'), { recursive: true }); writeFileSync(join(d, f), 'x'); }
  writeFileSync(join(d, '.gitignore'), 'secret.txt\n');
  const { files } = await listPublishable(d);
  assert.deepEqual(files, ['.env.example', '.gitignore', 'index.html', 'src/app.js']);
});

test('the state file of a folder: a name or a version that are not real ones are ignored', async () => {
  const { readState } = await import('./pack-under-test.mjs');
  const withState = (s) => { const d = mkdtempSync(join(tmpdir(), 'st-')); writeFileSync(join(d, '.apprua.json'), typeof s === 'string' ? s : JSON.stringify(s)); return d; };
  assert.deepEqual(readState(withState({ app: 'my-notes', url: 'http://x', commit: 'abc1234' })), { app: 'my-notes', commit: 'abc1234' });
  assert.deepEqual(readState(withState({ app: '../admin/users/a@b.c/revoke?', commit: 'abc1234' })), {}, 'a path is not a name');
  assert.deepEqual(readState(withState({ app: 'other-app/stop?x=', commit: 'abc1234' })), {});
  assert.deepEqual(readState(withState({ app: ['my-notes'], commit: 'abc1234' })), {});
  assert.deepEqual(readState(withState({ app: 'my-notes', commit: '../x' })), { app: 'my-notes' }, 'no version: treated as never published from here');
  assert.deepEqual(readState(withState('not json')), {});
  assert.deepEqual(readState(mkdtempSync(join(tmpdir(), 'st-'))), {});
});

test('files that are keys by their name stop the publication before anything is sent', async () => {
  const { keyFiles, listPublishable } = await import('./pack-under-test.mjs');
  assert.deepEqual(keyFiles(['index.html', 'certs/server.pem', 'deploy/id_ed25519', 'a/credentials.json', 'x.KEY', 'keyboard.js', 'docs/pem.md']),
    ['certs/server.pem', 'deploy/id_ed25519', 'a/credentials.json', 'x.KEY']);
  const d = mkdtempSync(join(tmpdir(), 'kf-'));
  for (const f of ['index.html', 'certs/server.key']) { mkdirSync(join(d, f, '..'), { recursive: true }); writeFileSync(join(d, f), 'x'); }
  // (packFolder itself refuses a temporary folder on Windows, where it sits inside AppData: the two halves are tried apart)
  assert.deepEqual(keyFiles((await listPublishable(d)).files), ['certs/server.key']);
  writeFileSync(join(d, '.gitignore'), '*.key\n');
  assert.deepEqual(keyFiles((await listPublishable(d)).files), [], 'ignored by the project: published without it');
});

test('packing: .gitignore in subfolders, keys of the PC never, folders that are not a project refused', async () => {
  const { listPublishable, checkFolder } = await import('./pack-under-test.mjs');
  const d = mkdtempSync(join(tmpdir(), 'pk-'));
  for (const f of ['web/index.html', 'web/build/big.js', '.ssh/id_ed25519', '.aws/credentials', '.npmrc', '.bash_history'])
    { mkdirSync(join(d, f, '..'), { recursive: true }); writeFileSync(join(d, f), 'x'); }
  writeFileSync(join(d, 'web/.gitignore'), 'build/\n');
  assert.deepEqual((await listPublishable(d)).files, ['web/.gitignore', 'web/index.html']);
  const home = join(tmpdir(), 'casa');
  assert.throws(() => checkFolder(home, home), /home folder/);
  assert.throws(() => checkFolder(tmpdir(), home), /contains your home/);
  assert.throws(() => checkFolder(join(home, '.ssh'), home), /keys and settings/);
  assert.throws(() => checkFolder(join(home, '.config', 'x'), home), /keys and settings/);
  assert.throws(() => checkFolder(join(home, 'a', '.aws'), home), /keys and settings/);
  assert.throws(() => checkFolder(parse(home).root, home), /root of a drive/);
  checkFolder(join(home, 'progetti', 'library'), home);   // a project may be called "library"
  checkFolder(join(home, 'progetti', 'notes'), home);
  // a link (a junction on Windows) that looks like a project but leads to the keys or to the home folder
  const realHome = mkdtempSync(join(tmpdir(), 'casa-'));
  mkdirSync(join(realHome, '.ssh'));
  const links = mkdtempSync(join(tmpdir(), 'link-'));
  symlinkSync(join(realHome, '.ssh'), join(links, 'my-app'), 'junction');
  symlinkSync(realHome, join(links, 'other-app'), 'junction');
  assert.throws(() => checkFolder(join(links, 'my-app'), realHome), /keys and settings/);
  assert.throws(() => checkFolder(join(links, 'other-app'), realHome), /home folder/);
});

test('admin tools appear only for an admin token', async () => {
  const http = await import('node:http');
  const srv = http.createServer((req, res) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ email: 'a@x', role: 'admin' })); });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const p = spawn(process.execPath, ['dist/server.mjs'], { env: { ...process.env, APPRUA_URL: `http://127.0.0.1:${srv.address().port}`, APPRUA_TOKEN: 't' } });
  const send = (m) => p.stdin.write(JSON.stringify(m) + '\n');
  let buf = '';
  const tools = await new Promise((resolve, reject) => {
    p.stdout.on('data', (d) => {
      buf += d; for (const line of buf.split('\n').slice(0, -1)) {
        const m = JSON.parse(line);
        if (m.id === 1) { send({ jsonrpc: '2.0', method: 'notifications/initialized' }); send({ jsonrpc: '2.0', id: 2, method: 'tools/list' }); }
        if (m.id === 2) resolve(m.result.tools);
      }
      buf = buf.split('\n').at(-1);
    });
    setTimeout(() => reject(new Error('timeout')), 10000);
    send({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } } });
  });
  p.kill(); srv.close();
  const names = tools.map((t) => t.name);
  assert.equal(tools.length, 25);
  assert.ok(names.includes('admin_delete_app') && names.includes('admin_list_apps'));
  assert.equal(tools.find((t) => t.name === 'admin_delete_app').annotations.destructiveHint, true);
});
