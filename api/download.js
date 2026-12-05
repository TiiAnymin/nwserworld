const ALLOWED_HOSTS = new Set([
  'legacy.kpopping.com',
  'pbs.twimg.com',
  'i.pinimg.com',
  'image.xportsnews.com',
  'hips.hearstapps.com',
  'archive.myvibrary.com',
  'talkimg.imbc.com',
  'cgeimage.commutil.kr'
]);
const MAX_BYTES = 20 * 1024 * 1024;
const MAX_REDIRECTS = 3;

function allowedHttpsUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || !ALLOWED_HOSTS.has(url.hostname) || url.username || url.password) return null;
    return url;
  } catch {
    return null;
  }
}

async function fetchAllowedImage(initialUrl) {
  let current = initialUrl;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    const response = await fetch(current, {
      redirect: 'manual',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; NSWERworld/1.0)',
        'Referer': 'https://www.bilibili.com/'
      },
      signal: AbortSignal.timeout(10000)
    });

    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get('location');
      if (!location || hop === MAX_REDIRECTS) throw new Error('Too many redirects');
      const next = allowedHttpsUrl(new URL(location, current).toString());
      if (!next) throw new Error('Redirect host not allowed');
      current = next;
      continue;
    }
    return response;
  }
  throw new Error('Unable to fetch image');
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).send('Method not allowed');
  }

  const target = allowedHttpsUrl(String(req.query?.url || ''));
  if (!target) return res.status(403).send('Image host not allowed');

  try {
    const upstream = await fetchAllowedImage(target);
    if (!upstream.ok) return res.status(502).send('Unable to fetch original image');

    const contentType = (upstream.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'].includes(contentType)) {
      return res.status(415).send('Source is not a supported image');
    }

    const declaredLength = Number(upstream.headers.get('content-length') || 0);
    if (declaredLength > MAX_BYTES) return res.status(413).send('Image is larger than the 20 MB download limit');

    const bytes = Buffer.from(await upstream.arrayBuffer());
    if (bytes.length > MAX_BYTES) return res.status(413).send('Image is larger than the 20 MB download limit');

    const requestedName = String(req.query?.name || 'NSWERworld-photo')
      .normalize('NFKC')
      .replace(/[^\p{L}\p{N}._-]+/gu, '_')
      .replace(/^\.+/, '')
      .slice(0, 70) || 'NSWERworld-photo';
    const extension = ({ 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif', 'image/avif': '.avif' })[contentType];
    const filename = requestedName.replace(/\.(jpg|jpeg|png|webp|gif|avif)$/i, '') + extension;

    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Length', String(bytes.length));
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.status(200).send(bytes);
  } catch (error) {
    const timedOut = error?.name === 'TimeoutError' || error?.name === 'AbortError';
    return res.status(502).send(timedOut ? 'Image source timed out' : 'Image download failed');
  }
}
