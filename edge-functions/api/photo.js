/** EdgeOne Makers: GET /api/photo?url=https%3A%2F%2F... */
const ALLOWED_HOSTS = new Set([
  "0.soompi.io",
  "assets.teenvogue.com",
  "cdn.mhns.co.kr",
  "cdn.prod.website-files.com",
  "cdn.shopify.com",
  "cdnimg.melon.co.kr",
  "d1al7qj7ydfbpt.cloudfront.net",
  "d1meds70430yck.cloudfront.net",
  "dispatch.cdnser.be",
  "dreamers.id",
  "heynoona.com",
  "hips.hearstapps.com",
  "i.imgur.com",
  "i.pinimg.com",
  "i.postimg.cc",
  "image.ytn.co.kr",
  "kpopping.com",
  "legacy.kpopping.com",
  "megapx-assets.dcard.tw",
  "mystarroom-public-cdn.makestar.com",
  "pbs.twimg.com",
  "stat.ameba.jp",
  "thumbnews.nateimg.co.kr",
  "www.allkpop.com",
  "www.dreamers.id",
  "www.mixmagazine.in.th",
  "www.wowkeren.com"
]);
const MAX_BYTES = 8 * 1024 * 1024;

function isAllowed(url) {
  return url.protocol === 'https:' && ALLOWED_HOSTS.has(url.hostname.toLowerCase());
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=UTF-8', 'cache-control': 'no-store' } });
}
function refererFor(host) {
  if (host === 'megapx-assets.dcard.tw') return 'https://www.dcard.tw/';
  if (host.endsWith('cloudfront.net')) return 'https://nmixx.jype.com/';
  if (host === 'pbs.twimg.com') return 'https://x.com/';
  if (host === '0.soompi.io') return 'https://www.soompi.com/';
  if (host.includes('kpopping.com')) return 'https://kpopping.com/';
  if (host === 'cdnimg.melon.co.kr') return 'https://www.melon.com/';
  if (host === 'i.pinimg.com') return 'https://www.pinterest.com/';
  return `https://${host}/`;
}

export default async function onRequest({ request }) {
  if (request.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
  const requestUrl = new URL(request.url);
  const raw = requestUrl.searchParams.get('url') || '';
  if (!raw || raw.length > 2048) return json({ error: 'Missing or invalid image URL' }, 400);
  let target;
  try { target = new URL(raw); } catch (_) { return json({ error: 'Invalid image URL' }, 400); }
  if (!isAllowed(target)) return json({ error: 'Image host is not allowed' }, 403);
  try {
    const upstream = await fetch(target.toString(), {
      redirect: 'follow',
      signal: AbortSignal.timeout(12000),
      headers: {
        'accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'user-agent': 'Mozilla/5.0 (compatible; NSWERworldPhotoRelay/1.0)',
        'referer': refererFor(target.hostname.toLowerCase())
      }
    });
    if (!upstream.ok) return json({ error: 'Image source unavailable', upstreamStatus: upstream.status }, 502);
    let finalUrl;
    try { finalUrl = new URL(upstream.url || target.toString()); } catch (_) { finalUrl = target; }
    if (!isAllowed(finalUrl)) return json({ error: 'Image redirected to an unapproved host' }, 502);
    const contentType = (upstream.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!contentType.startsWith('image/')) return json({ error: 'Source did not return an image' }, 415);
    const length = Number(upstream.headers.get('content-length') || 0);
    if (length > MAX_BYTES) return json({ error: 'Image is too large' }, 413);
    const bytes = await upstream.arrayBuffer();
    if (!bytes.byteLength || bytes.byteLength > MAX_BYTES) return json({ error: 'Image is empty or too large' }, 413);
    return new Response(bytes, {
      status: 200,
      headers: {
        'content-type': contentType,
        'content-length': String(bytes.byteLength),
        'cache-control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
        'cross-origin-resource-policy': 'cross-origin',
        'x-content-type-options': 'nosniff',
        'content-disposition': 'inline'
      }
    });
  } catch (error) {
    return json({ error: 'Photo relay failed', detail: String(error?.message || error).slice(0, 160) }, 502);
  }
}
