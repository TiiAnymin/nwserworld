export default function onRequest({ request }) {
  if (request.method !== 'GET') {
    return new Response(JSON.stringify({
      ok: false,
      error: 'Method not allowed'
    }), {
      status: 405,
      headers: {
        'content-type': 'application/json; charset=UTF-8',
        'allow': 'GET'
      }
    });
  }

  return new Response(JSON.stringify({
    ok: true,
    service: 'NSWERworld API',
    version: '0.4.0-edgeone',
    platform: 'EdgeOne Makers'
  }), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=UTF-8',
      'cache-control': 'no-store'
    }
  });
}
