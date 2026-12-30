import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';

const uid = '61121494-dadf1594-27a2-44aa-8276-f0c0f631412e';
const endpoint = 'https://api.postman.com/collections/' + uid;
const id = uid.slice(uid.indexOf('-') + 1);

export function readSource() {
  return JSON.parse(readFileSync(new URL('../HIOBuy.postman_collection.json', import.meta.url), 'utf8'));
}

export function validate(source) {
  if (source.info?.schema !== 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'
      || !source.info.name || !source.info.description || !source.item?.length) {
    throw new Error('Expected a non-empty Postman v2.1 collection');
  }
  if (source.auth?.type !== 'bearer' || source.auth.bearer?.[0]?.value !== '{{HIOBUY_API_KEY}}'
      || source.variable?.length || /PMAK-|hio_live_[a-zA-Z0-9]/.test(JSON.stringify(source))) {
    throw new Error('Only use environment references for credentials');
  }
  let count = 0;
  function visit(items) {
    const names = new Set();
    for (const item of items) {
      if (!item.name || names.has(item.name)) throw new Error('Missing or duplicate sibling name');
      names.add(item.name);
      if (item.item) {
        visit(item.item);
      } else {
        const request = item.request;
        if (!request?.method || !request.url?.raw?.startsWith('https://api.hiobuy.com/')
            || request.url.protocol !== 'https' || request.url.host.join('.') !== 'api.hiobuy.com') {
          throw new Error('Expected a HIOBuy HTTPS request');
        }
        count++;
      }
    }
  }
  visit(source.item);
  if (!count) throw new Error('No requests found');
  return count;
}

// Postman replaces the entire tree on PUT. Carry IDs across edits and
// reordering. Reject unrecognized items instead of deleting them silently.
function retainIds(local, remote) {
  const remaining = new Set(local);
  for (const old of remote) {
    const matches = [...remaining].filter(item =>
      item.id ? item.id === old.id : item.name === old.name);
    const [item] = matches;
    if (!old.id || matches.length !== 1 || Boolean(item.item) !== Boolean(old.item)) {
      throw new Error('Cannot safely match a remote folder, request or example. Check names and IDs.');
    }
    remaining.delete(item);
    item.id = old.id;
    if (old.item) retainIds(item.item, old.item);
    if (old.response) retainIds(item.response ?? [], old.response);
  }
}

function checkIdentity(collection) {
  if (collection?.info?._postman_id !== id || !collection.item?.length) {
    throw new Error('Unexpected or empty Postman collection');
  }
}

// Ignore server-generated metadata and normalize Markdown descriptions.
function snapshot(collection) {
  const description = value => (value?.content ?? value ?? '').replaceAll('\r\n', '\n').trim();
  const items = list => list.map(item => ({
    name: item.name,
    description: description(item.request?.description ?? item.description),
    method: item.request?.method,
    url: item.request?.url?.raw,
    body: item.request?.body?.raw,
    examples: (item.response ?? []).map(r => [r.name, r.code, r.body]),
    children: items(item.item ?? []),
  }));
  return [collection.info.name, description(collection.info.description), items(collection.item)];
}

export async function sync(source, key, send = fetch) {
  if (!key?.trim()) throw new Error('Set the POSTMAN_API_KEY repository secret');
  const count = validate(source);
  async function api(method, collection) {
    const response = await send(endpoint, {
      method,
      headers: { 'X-API-Key': key.trim(), 'Content-Type': 'application/json' },
      redirect: 'error',
      signal: AbortSignal.timeout(30000),
      body: collection && JSON.stringify({ collection }),
    });
    if (response.status !== 200) throw new Error('Postman ' + method + ' returned HTTP ' + response.status);
    return (await response.json()).collection;
  }

  const current = await api('GET');
  checkIdentity(current);
  const next = structuredClone(source);
  next.info._postman_id = id;
  retainIds(next.item, current.item);
  await api('PUT', next);
  const published = await api('GET');
  checkIdentity(published);
  if (!isDeepStrictEqual(snapshot(next), snapshot(published))) {
    throw new Error('Published collection content differs from GitHub');
  }
  // Verify old IDs still resolve, even when new items were added.
  retainIds(structuredClone(next.item), published.item);
  return count;
}

if (import.meta.main) {
  const count = await sync(readSource(), process.env.POSTMAN_API_KEY);
  console.log('Published and verified ' + count + ' requests in ' + uid);
}
