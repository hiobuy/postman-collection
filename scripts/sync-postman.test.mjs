import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readSource, sync, validate } from './sync-postman.mjs';

const id = 'dadf1594-27a2-44aa-8276-f0c0f631412e';
function mockApi(source, afterWrite = () => {}) {
  const methods = [];
  let cloud = structuredClone(source);
  cloud.info._postman_id = id;
  let n = 0;
  function assign(items) {
    for (const item of items) {
      item.id ??= 'item-' + n++;
      assign(item.item ?? []);
      assign(item.response ?? []);
    }
  }
  assign(cloud.item);
  async function send(url, options) {
    assert.equal(url, 'https://api.postman.com/collections/61121494-' + id);
    assert.equal(options.headers['X-API-Key'], 'test-key');
    assert.equal(options.redirect, 'error');
    methods.push(options.method);
    if (options.method === 'PUT') {
      cloud = JSON.parse(options.body).collection;
      assign(cloud.item);
      afterWrite(cloud);
    }
    return Response.json({ collection: cloud });
  }
  return { send, methods, current: () => cloud };
}

test('validate the repository collection without making business requests', () => {
  const source = readSource();
  assert.ok(validate(source) > 0);
  source.auth.bearer[0].value = 'literal';
  assert.throws(() => validate(source), /credentials/);
});

test('publish edits and additions while keeping folder, request and example IDs', async () => {
  const source = readSource();
  const api = mockApi(source);
  const folder = api.current().item[0];
  const first = folder.item[0];
  source.info.description += '\nNew instructions';
  source.item[0].item.reverse();
  source.item[0].item.push({ ...structuredClone(source.item[0].item[0]), name: 'New request' });
  await sync(source, 'test-key', api.send);
  assert.deepEqual(api.methods, ['GET', 'PUT', 'GET']);
  const published = api.current().item[0];
  assert.equal(published.id, folder.id);
  const edited = published.item.find(item => item.name === first.name);
  assert.equal(edited.id, first.id);
  assert.equal(edited.response[0].id, first.response[0].id);
});

test('stop before PUT when a remote request would be lost', async () => {
  const source = readSource();
  const api = mockApi(source);
  source.item[0].item.pop();
  await assert.rejects(sync(source, 'test-key', api.send), /safely match/);
  assert.deepEqual(api.methods, ['GET']);
});

test('stop before writing on missing credentials, HTTP failure or incorrect target', async () => {
  const source = readSource();
  const api = mockApi(source);
  await assert.rejects(sync(source, '', api.send), /POSTMAN_API_KEY/);
  await assert.rejects(sync(source, 'test-key', async () => new Response(null, { status: 403 })), /403/);
  api.current().info._postman_id = 'wrong';
  await assert.rejects(sync(source, 'test-key', api.send), /Unexpected/);
  assert.deepEqual(api.methods, ['GET']);
});

test('detect a failed read-back and changed IDs', async () => {
  const source = readSource();
  const stale = mockApi(source, cloud => { cloud.info.description = 'old'; });
  await assert.rejects(sync(source, 'test-key', stale.send), /differs/);
  const replaced = mockApi(source, cloud => { cloud.item[0].id = 'replacement'; });
  await assert.rejects(sync(source, 'test-key', replaced.send), /safely match/);
});

test('document each public request and keep the index aligned with the collection', () => {
  const { item: folders } = readSource();
  const guide = readFileSync(new URL('../docs/requests.md', import.meta.url), 'utf8');
  const names = new Set();
  for (const folder of folders) {
    assert.ok(guide.includes('## ' + folder.name));
    for (const item of folder.item) {
      assert.ok(!names.has(item.name), item.name);
      names.add(item.name);
      assert.ok(guide.includes('[' + item.name + ']('), item.name);
      assert.ok(item.request.description.includes('https://hiobuy.com/en/api-docs/'), item.name);
      assert.match(item.request.url.raw, /^https:\/\/api[.]hiobuy[.]com\/(v1\/|ai\/v1\/|mcp$)/);
      if (item.request.body?.mode === 'raw') JSON.parse(item.request.body.raw);
      assert.ok(item.response?.length, item.name);
      for (const response of item.response) {
        assert.equal(response.originalRequest.method, item.request.method);
        assert.equal(response.originalRequest.url.raw, item.request.url.raw);
        JSON.parse(response.body);
      }
    }
  }
});

test('live examples never enable reference requests and missing inputs stop execution', () => {
  const { item: folders } = readSource();
  function skipped(folder, item, env) {
    let stopped = false;
    const pm = {
      info: { requestName: item.name },
      environment: { get: key => env[key] },
      request: { toJSON: () => item.request },
      execution: { skipRequest: () => { stopped = true; } },
    };
    const script = folder.event.find(e => e.listen === 'prerequest').script.exec.join('\n');
    runInNewContext(script, { pm, console: { warn() {} } }, { timeout: 1000 });
    return stopped;
  }
  for (const folder of folders.slice(3)) {
    for (const item of folder.item) {
      assert.ok(skipped(folder, item, { HIOBUY_RUN_EXAMPLES: 'true' }), item.name);
    }
  }
  const orders = folders.find(f => f.name.endsWith(' - Purchase orders'));
  const payment = orders.item.find(r => r.name === 'Pay a purchase order');
  assert.ok(skipped(orders, payment, { HIOBUY_RUN_REQUEST: payment.name }));
  const products = folders.find(f => f.name.endsWith(' - Products and images'));
  const detail = products.item.find(r => r.name === 'Get product details');
  assert.equal(skipped(products, detail, { HIOBUY_RUN_REQUEST: detail.name }), false);
});
