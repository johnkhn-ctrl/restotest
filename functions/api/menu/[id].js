import { menu } from '../../_shared/menu-data.js';

export async function onRequestGet({ params }) {
  const item = (menu.items || []).find(entry => entry.id === params.id);

  if (!item) {
    return Response.json({ error: 'Menu item not found.' }, { status: 404 });
  }

  return Response.json(item, {
    headers: {
      'Cache-Control': 'public, max-age=300'
    }
  });
}
