// Carga y valida src/content/sitio.json. Todo lo calculado (números, vitrina, colores, portadas) sale de aquí.
import { z } from 'astro/zod';
import type { ImageMetadata } from 'astro';
import datos from '../content/sitio.json';

export type Idioma = 'es' | 'en';
export const idiomas: Idioma[] = ['es', 'en'];

const bilingue = z.object({ es: z.string().min(1), en: z.string().min(1) });
const textoOBilingue = z.union([z.string().min(1), bilingue]);
const url = z.url();

const proyecto = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/, 'solo minúsculas, números y guiones'),
    nombre: z.string().min(1),
    seccion: z.enum(['destacado', 'tarjeta', 'oculto']),
    fecha: z.string().regex(/^\d{4}-\d{2}$/, 'formato AAAA-MM'),
    evento: textoOBilingue.optional(),
    lugar: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
    texto: z.object({ es: z.string().min(1).nullable(), en: z.string().min(1).nullable() }).optional(),
    stack: z.array(z.string().min(1)).default([]),
    portada: z.string().min(1).optional(),
    ilustracion: z.enum(['codriver', 'safeearth', 'havy', 'standby']).optional(),
    alt: bilingue.optional(),
    color: z.enum(['marino', 'cielo', 'azul', 'amarillo']).optional(),
    repo: url.nullable().optional(),
    demo: url.nullable().optional(),
  })
  .strict()
  .superRefine((p, ctx) => {
    if (p.seccion !== 'oculto' && (!p.texto?.es || !p.texto?.en))
      ctx.addIssue({ code: 'custom', path: ['texto'], message: 'falta "es" o "en" (obligatorio si no está oculto)' });
    if (p.seccion !== 'oculto' && (p.portada || p.ilustracion) && !p.alt)
      ctx.addIssue({ code: 'custom', path: ['alt'], message: 'falta la descripción de la imagen en es y en' });
    if (p.color && p.seccion !== 'destacado')
      ctx.addIssue({ code: 'custom', path: ['color'], message: 'solo se usa en destacados' });
  });

const esquema = z.object({
  perfil: z.object({
    nombre: z.string().min(1),
    nombreCompleto: z.string().min(1),
    correo: z.email(),
    github: url,
    linkedin: url,
    ciudad: z.string().min(1),
    foto: bilingue,
    presentacion: bilingue,
    numeros: z.array(z.object({ dato: z.enum(['podios', 'primeros', 'proyectos']), texto: bilingue })),
  }),
  habilidades: z.array(z.object({ icono: z.string().min(1), titulo: textoOBilingue, texto: bilingue })),
  proyectos: z.array(proyecto).min(1),
  camino: z.array(
    z.object({
      icono: z.string().min(1),
      anio: z.number().int(),
      periodo: bilingue,
      lugar: z.string().min(1),
      puesto: bilingue,
      texto: bilingue,
    }),
  ),
  interfaz: z.record(z.string(), z.unknown()),
});

// Imágenes por carpeta: src/assets/proyectos/<id>/<archivo>
const imagenes = import.meta.glob<ImageMetadata>('/src/assets/proyectos/*/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});

function fallar(errores: string[]): never {
  throw new Error(`\n\nsitio.json no es válido:\n${errores.map((e) => `  - ${e}`).join('\n')}\n`);
}

const r = esquema.safeParse(datos);
if (!r.success) {
  const crudos = (datos as any).proyectos ?? [];
  fallar(
    r.error.issues.map((i) => {
      const ruta = [...i.path];
      // proyectos.3.texto -> proyectos[caremap].texto
      if (ruta[0] === 'proyectos' && typeof ruta[1] === 'number') ruta[1] = `[${crudos[ruta[1]]?.id ?? ruta[1]}]`;
      const msg = i.message.endsWith('received undefined') ? 'falta este campo obligatorio' : i.message;
      return `${ruta.join('.').replace('.[', '[')}: ${msg}`;
    }),
  );
}
const sitio = r.data;

const errores: string[] = [];
const vistos = new Set<string>();
for (const p of sitio.proyectos) {
  if (vistos.has(p.id)) errores.push(`proyectos[${p.id}]: el id está repetido`);
  vistos.add(p.id);
  if (p.portada && !imagenes[`/src/assets/proyectos/${p.id}/${p.portada}`])
    errores.push(`proyectos[${p.id}].portada: no existe src/assets/proyectos/${p.id}/${p.portada}`);
}
if (errores.length) fallar(errores);

// --- Calculado ---
const coloresDestacado = ['marino', 'cielo', 'azul', 'amarillo'] as const;

export const proyectos = sitio.proyectos.map((p) => ({
  ...p,
  imagen: p.portada ? imagenes[`/src/assets/proyectos/${p.id}/${p.portada}`] : undefined,
}));
export type Proyecto = (typeof proyectos)[number];

export const destacados = proyectos
  .filter((p) => p.seccion === 'destacado')
  .map((p, i) => ({ ...p, color: p.color ?? coloresDestacado[i % coloresDestacado.length] }));
export const tarjetas = proyectos.filter((p) => p.seccion === 'tarjeta');

// sort es estable: empata por orden en el archivo
export const vitrina = proyectos.filter((p) => p.lugar).sort((a, b) => a.lugar! - b.lugar!);

export const numeros = {
  podios: vitrina.length,
  primeros: vitrina.filter((p) => p.lugar === 1).length,
  proyectos: proyectos.length,
};

export const { perfil, habilidades, camino } = sitio;
export const interfaz = sitio.interfaz as Record<string, any>;

/** Devuelve el texto en el idioma pedido; acepta texto simple o {es, en}. */
export function t(valor: unknown, idioma: Idioma): string {
  if (valor == null) return '';
  if (typeof valor === 'string') return valor;
  return (valor as Record<Idioma, string | null>)[idioma] ?? '';
}

/** Reemplaza {podios}, {primeros} y {proyectos} con los números calculados. */
export function conNumeros(texto: string): string {
  return texto.replace(/\{(\w+)\}/g, (m, k) => String((numeros as Record<string, number>)[k] ?? m));
}
