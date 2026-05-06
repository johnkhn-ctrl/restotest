import { menu } from '../_shared/menu-data.js';

export async function onRequestGet() {
  return Response.json({ categories: menu.categories || [] }, {
    headers: {
      'Cache-Control': 'public, max-age=300'
    }
  });
}
