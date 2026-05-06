export async function onRequestGet() {
  return Response.json({
    ok: true,
    service: 'restaurant-menu-api',
    platform: 'cloudflare-pages-functions',
    timestamp: new Date().toISOString()
  }, {
    headers: {
      'Cache-Control': 'no-store'
    }
  });
}
