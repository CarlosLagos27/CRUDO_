/**
 * Orden de la galería de cada proyecto: piezas parecidas juntas, y los logos en degradé de claro a oscuro.
 * Los números son el nombre del archivo en /public/proyectos/<slug> (01.webp = 1). Lo que no esté listado se muestra al final.
 * Si se cambia la lista de piezas en scripts/build-projects.mjs, revisar estos números.
 */
export type GallerySet = { label: string; items: number[]; logos?: boolean; contain?: boolean; rows?: boolean; bg?: Record<number, string> };

export const GALLERY_SETS: Record<string, GallerySet[]> = {
  piccolino: [
    { label: 'Marca', items: [1, 2], logos: true, contain: true },
    { label: 'Aplicaciones', items: [3, 4, 5, 6, 7, 8] },
    { label: 'Campaña', items: [9, 11, 10] },
  ],
  'mart-bakery': [
    { label: 'Marca', items: [1, 2], logos: true },
    { label: 'Packaging y stickers', items: [14, 7, 8, 13, 12, 9, 11, 10] },
    { label: 'Local y equipo', items: [5, 4, 6, 3] },
  ],
  miga: [
    { label: 'Marca', items: [8, 7, 6], logos: true, contain: true, bg: { 6: '#694226' } },
    { label: 'En el local', items: [2, 12, 5, 3, 11] },
    { label: 'Campaña y papelería', items: [1, 4, 10, 9] },
  ],
  'nube-skin': [
    { label: 'Marca', items: [3, 2, 1, 4], logos: true },
    { label: 'Campaña', items: [6, 7, 8, 9] },
    { label: 'Redes', items: [11, 12, 5, 10] },
  ],
  archetype: [
    { label: 'Marca', items: [1, 9], logos: true, contain: true },
    { label: 'Color', items: [2, 8, 3] },
    { label: 'Blanco y negro', items: [6, 4, 7, 5] },
  ],
  malcriada: [
    { label: 'La torta', items: [2, 4, 8, 11] },
    { label: 'Bebidas', items: [5, 6, 3] },
    { label: 'El local y su gente', items: [1, 7, 9, 10] },
  ],
  'da-vinci': [
    { label: 'Marca', items: [1, 3, 2, 5, 4], logos: true },
    { label: '4 tips bucodentales', items: [6, 7, 8, 9, 10, 11], rows: true },
    { label: 'En la clínica', items: [12, 13] },
    { label: 'Servicios y novedades', items: [14, 15, 16] },
  ],
  anma: [
    { label: 'Logo principal', items: [1, 5, 2, 3, 4], logos: true },
    { label: 'Monograma', items: [6, 9, 10, 8, 11, 7], logos: true },
    { label: 'Producto', items: [12, 17, 13, 14, 16, 20, 19, 18, 15] },
  ],
};
