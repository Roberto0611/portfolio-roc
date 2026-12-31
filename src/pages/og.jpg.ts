// Imagen para compartir en redes (1200x630): cielo, nubes, la foto en su ventana y la nieve.
// Sin texto: el título lo pone cada red debajo de la imagen.
// sharp ya viene con Astro (es su servicio de imágenes).
import sharp from 'sharp';

const W = 1200, H = 630;
const ventana = { x: 380, y: 64, w: 440, h: 600 };
const nube = 'M40 100a34 34 0 0 1-4-67.800A52 52 0 0 1 132 22a44 44 0 0 1 78 14 32 32 0 0 1 46 26 20 20 0 0 1 4 38z';

export async function GET() {
  const { w, h } = ventana;
  const ancho = await sharp('src/assets/hero.jpg').resize({ width: w }).toBuffer({ resolveWithObject: true });
  // Mismo encuadre que la portada de escritorio (object-position 50% 76%).
  const top = Math.round((ancho.info.height - h) * 0.76);
  const arco = Buffer.from(`<svg width="${w}" height="${h}"><path d="M0 ${w / 2}A${w / 2} ${w / 2} 0 0 1 ${w} ${w / 2}V${h}H0Z"/></svg>`);
  const foto = await sharp(ancho.data).extract({ left: 0, top, width: w, height: h })
    .composite([{ input: arco, blend: 'dest-in' }]).png().toBuffer();

  const cielo = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="#8db8ff"/>
    <path d="${nube}" fill="#b9d3ff" transform="translate(-40 360) scale(1.2)"/>
    <path d="${nube}" fill="#b9d3ff" transform="translate(880 150) scale(.9)"/>
  </svg>`);
  const nieve = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 560 C160 578 330 582 520 566 C680 550 800 548 930 556 C1070 566 1180 552 1200 540 V630 H0Z" fill="#f5f8fd"/>
  </svg>`);

  const jpg = await sharp(cielo)
    .composite([{ input: foto, left: ventana.x, top: ventana.y }, { input: nieve }])
    .jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
}
