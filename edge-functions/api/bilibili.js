
/**
 * EdgeOne Makers API
 * GET /api/bilibili?bvid=BV...
 */
const VIDEO_ID_PATTERN = /^BV[0-9A-Za-z]{10}$/;
const API = 'https://api.bilibili.com/x/web-interface/view';

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=UTF-8',
      'cache-control': 'no-store'
    }
  });
}

export default async function onRequest({ request }) {
  if (request.method !== 'GET') {
    return json({ error: 'Method not allowed' }, 405);
  }

  const url = new URL(request.url);
  const bvid = (url.searchParams.get('bvid') || '').trim();

  if (!VIDEO_ID_PATTERN.test(bvid)) {
    return json({ error: 'Invalid Bilibili video ID' }, 400);
  }

  try {
    const response = await fetch(
      `${API}?bvid=${encodeURIComponent(bvid)}`,
      {
        headers: {
          'accept': 'application/json',
          'user-agent': 'Mozilla/5.0',
          'referer': 'https://www.bilibili.com/'
        }
      }
    );

    if (!response.ok) {
      return json({ error: 'Bilibili service unavailable' }, 502);
    }

    const result = await response.json();

    if (result.code !== 0 || !result.data) {
      return json({
        error: result.message || 'Video unavailable',
        upstreamCode: result.code
      }, 502);
    }

    const video = result.data;

    return json({
      bvid: video.bvid || bvid,
      title: video.title || '',
      pic: String(video.pic || '').replace(/^http:/, 'https:'),
      owner: video.owner?.name || '',
      duration: Number(video.duration || 0)
    });
  } catch (error) {
    return json({
      error: 'Unable to reach Bilibili',
      detail: String(error.message || '').slice(0, 160)
    }, 502);
  }
}
