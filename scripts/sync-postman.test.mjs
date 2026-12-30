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
