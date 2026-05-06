import { menu } from '../_shared/menu-data.js';

export async function onRequestGet() {
  return Response.json(menu, {
    headers: {
      'Cache-Control': 'public, max-age=300'
    }
  });
}
