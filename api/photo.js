/**
 * Same-origin photo relay for external editorial / official image sources.
 * GET /api/photo?url=https%3A%2F%2F...
 * Only known image hosts are accepted; image bytes are cached at the edge.
 */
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

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const raw = Array.isArray(req.query.url) ? req.query.url[0] : req.query.url;
  if (!raw || String(raw).length > 2048) return res.status(400).json({ error: 'Missing or invalid image URL' });
  let target;
  try { target = new URL(String(raw)); } catch (_) { return res.status(400).json({ error: 'Invalid image URL' }); }
  if (!isAllowed(target)) return res.status(403).json({ error: 'Image host is not allowed' });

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
    if (!upstream.ok) return res.status(502).json({ error: 'Image source unavailable', upstreamStatus: upstream.status });
    let finalUrl;
    try { finalUrl = new URL(upstream.url || target.toString()); } catch (_) { finalUrl = target; }
    if (!isAllowed(finalUrl)) return res.status(502).json({ error: 'Image redirected to an unapproved host' });
    const contentType = (upstream.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!contentType.startsWith('image/')) return res.status(415).json({ error: 'Source did not return an image' });
    const length = Number(upstream.headers.get('content-length') || 0);
    if (length > MAX_BYTES) return res.status(413).json({ error: 'Image is too large' });
    const bytes = Buffer.from(await upstream.arrayBuffer());
    if (!bytes.length || bytes.length > MAX_BYTES) return res.status(413).json({ error: 'Image is empty or too large' });
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Length', String(bytes.length));
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Disposition', 'inline');
    return res.status(200).send(bytes);
  } catch (error) {
    return res.status(502).json({ error: 'Photo relay failed', detail: String(error?.message || error).slice(0, 160) });
  }
}
