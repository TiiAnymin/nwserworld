const VIDEO_ID_PATTERN = /^BV[0-9A-Za-z]{10}$/;
const BILIBILI_API = 'https://api.bilibili.com/x/web-interface/view';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const bvid = String(req.query?.bvid || '').trim();
  if (!VIDEO_ID_PATTERN.test(bvid)) {
    return res.status(400).json({ error: 'Invalid Bilibili video ID' });
  }

  try {
    const upstream = await fetch(`${BILIBILI_API}?bvid=${encodeURIComponent(bvid)}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; NSWERworld/1.0)',
        'Referer': 'https://www.bilibili.com/'
      },
      signal: AbortSignal.timeout(9000)
    });

    if (!upstream.ok) {
      return res.status(502).json({ error: 'Bilibili metadata service is temporarily unavailable' });
    }

    const payload = await upstream.json();
    if (payload.code !== 0 || !payload.data) {
      return res.status(404).json({ error: payload.message || 'Video not found or unavailable' });
    }

    const video = payload.data;
    const result = {
      bvid: video.bvid,
      title: video.title,
      pic: String(video.pic || '').replace(/^http:\/\//i, 'https://'),
      owner: video.owner?.name || '',
      ownerMid: String(video.owner?.mid || ''),
      duration: Number(video.duration || 0),
      pubdate: Number(video.pubdate || 0)
    };

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.status(200).json(result);
  } catch (error) {
    const timedOut = error?.name === 'TimeoutError' || error?.name === 'AbortError';
    return res.status(502).json({ error: timedOut ? 'Bilibili request timed out' : 'Unable to reach Bilibili' });
  }
}
