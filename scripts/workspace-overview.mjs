import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const id = '7f2f7009-d06a-41d3-bf91-bbb50ee0ef0f';
const source = readFileSync(new URL('../docs/workspace.md', import.meta.url), 'utf8').trim().replaceAll('\r\n', '\n');
const [about, ...sections] = source.split('\n\n');
const description = sections.join('\n\n');
assert.ok(about && description.startsWith('# HIOBuy API\n'));
const { item } = JSON.parse(readFileSync(new URL('../HIOBuy.postman_collection.json', import.meta.url)));
const counts = item.flatMap(folder => folder.item).length + ' API requests across ' + item.length + ' folders';
assert.ok(description.includes(counts), 'Review the request and folder counts before publishing');
if (process.argv.includes('--check')) {
  console.log('Validated workspace overview for ' + counts);
  process.exit(0);
}

const key = process.env.POSTMAN_API_KEY?.trim();
assert.ok(key, 'Missing POSTMAN_API_KEY');
async function workspace(method) {
  const result = await fetch('https://api.postman.com/workspaces/' + id, {
    method,
    headers: { 'X-API-Key': key, 'Content-Type': 'application/json' },
    redirect: 'error',
    signal: AbortSignal.timeout(30000),
    body: method === 'PUT' ? JSON.stringify({ workspace: { about, description } }) : undefined,
  });
  if (!result.ok) {
    const data = await result.json().catch(() => ({}));
    const detail = result.status === 400 ? data.error?.message ?? data.detail ?? '' : '';
    throw Error('Postman ' + method + ' returned HTTP ' + result.status + ' ' + String(detail).replaceAll(key, '***').slice(0, 240));
  }
  const { workspace } = await result.json();
  assert.ok(workspace.id === id && workspace.name === 'HIOBuy', 'Unexpected workspace');
  return workspace;
}

const current = await workspace('GET');
assert.equal(current.visibility, 'public');
if (current.about !== about || current.description !== description) await workspace('PUT');
const published = await workspace('GET');
assert.equal(published.type, current.type);
assert.equal(published.visibility, current.visibility);
assert.ok(published.about === about, 'Unexpected workspace summary');
assert.ok(published.description?.trim() === description, 'Unexpected workspace description');
console.log('Verified HIOBuy public overview for ' + counts);
