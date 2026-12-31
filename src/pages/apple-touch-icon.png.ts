// Ícono para la pantalla de inicio de iPhone, hecho del mismo favicon.svg.
import sharp from 'sharp';

export async function GET() {
  const png = await sharp('public/favicon.svg', { density: 300 }).resize(180, 180).flatten({ background: '#8db8ff' }).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
