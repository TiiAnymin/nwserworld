/**
 * EdgeOne Makers Edge Function
 * Route: GET /api/download?url=https%3A...&name=...
 * Proxies only image files from the project's explicit host allowlist.
 */
const ALLOWED_HOSTS = new Set([
  'd1al7qj7ydfbpt.cloudfront.net',
  'm.cn.thejypshop.com',
  'hips.hearstapps.com',
  'www.nme.com',
  'cdn.tienphong.vn',
  'dispatch.cdnser.be',
  'images.khan.co.kr',
  'www.allkpop.com'
]);
const MAX_BYTES = 20 * 1024 * 1024;
const MAX_REDIRECTS = 3;
const SUPPORTED_TYPES = new Set([
  'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'
]);

function text(message, status, headers = {}) {
  return new Response(message, {
    status,
    headers: {
      'content-type': 'text/plain; charset=UTF-8',
      'x-content-type-options': 'nosniff',
      ...headers
    }
  });
}

function allowedHttpsUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || !ALLOWED_HOSTS.has(url.hostname) || url.username || url.password) {
      return null;
    }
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
        'user-agent': 'Mozilla/5.0 (compatible; NSWERworld/1.0)',
        'referer': current.hostname === 'd1al7qj7ydfbpt.cloudfront.net' ? 'https://nmixx.jype.com/' : `${current.origin}/`
      }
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

function limitedStream(body, maxBytes) {
  const reader = body.getReader();
  let total = 0;
  return new ReadableStream({
    async pull(controller) {
      try {
        const result = await reader.read();
        if (result.done) {
          controller.close();
          return;
        }
        total += result.value.byteLength;
        if (total > maxBytes) {
          await reader.cancel('Image exceeds the 20 MB limit');
          controller.error(new Error('Image exceeds the 20 MB limit'));
          return;
        }
        controller.enqueue(result.value);
      } catch (error) {
        controller.error(error);
      }
    },
    cancel(reason) {
      return reader.cancel(reason);
    }
  });
}

export default async function onRequest({ request }) {
  if (request.method !== 'GET') {
    return text('Method not allowed', 405, { allow: 'GET' });
  }

  const requestUrl = new URL(request.url);
  const target = allowedHttpsUrl(requestUrl.searchParams.get('url') || '');
  if (!target) return text('Image host not allowed', 403);

  try {
    const upstream = await fetchAllowedImage(target);
    if (!upstream.ok) return text('Unable to fetch original image', 502);

    const contentType = (upstream.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!SUPPORTED_TYPES.has(contentType)) {
      return text('Source is not a supported image', 415);
    }

    const declaredLength = Number(upstream.headers.get('content-length') || 0);
    if (declaredLength > MAX_BYTES) {
      return text('Image is larger than the 20 MB download limit', 413);
    }
    if (!upstream.body) return text('Image source returned an empty body', 502);

    const requestedName = (requestUrl.searchParams.get('name') || 'NSWERworld-photo')
      .normalize('NFKC')
      .replace(/[^\p{L}\p{N}._-]+/gu, '_')
      .replace(/^\.+/, '')
      .slice(0, 70) || 'NSWERworld-photo';
    const extensions = {
      'image/jpeg': '.jpg',
      'image/png': '.png',
      'image/webp': '.webp',
      'image/gif': '.gif',
      'image/avif': '.avif'
    };
    const filename = requestedName.replace(/\.(jpg|jpeg|png|webp|gif|avif)$/i, '') + extensions[contentType];
    const headers = {
      'content-type': contentType,
      'content-disposition': `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff'
    };
    if (declaredLength > 0) headers['content-length'] = String(declaredLength);

    return new Response(limitedStream(upstream.body, MAX_BYTES), {
      status: 200,
      headers
    });
  } catch (error) {
    return text(String(error?.message || '').includes('20 MB')
      ? 'Image is larger than the 20 MB download limit'
      : 'Image download failed', 502);
  }
}
