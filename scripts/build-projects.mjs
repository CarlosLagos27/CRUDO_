// Optimiza el material de /design/Proyectos para la web y genera lib/projects-media.json.
// Uso: node scripts/build-projects.mjs  (originales en Drive: PROJECTS_SRC="<SANTI Y CRUDO>/PROYECTOS"; el resultado se versiona en public/proyectos)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = path.resolve(process.env.PROJECTS_SRC || '../design/Proyectos');
const OUT = path.resolve('public/proyectos');
const MANIFEST = path.resolve('lib/projects-media.json');
if (!fs.existsSync(SRC)) throw new Error(`No existe la carpeta de originales: ${SRC}. Los originales están en Drive; definí PROJECTS_SRC.`);

/**
 * Por proyecto: carpeta de origen, portada (`cover`) y piezas de la galería.
 * Cada pieza se nombra por su ruta dentro de la carpeta del proyecto.
 * `g: 'stories'` agrupa piezas verticales de redes en una tira aparte.
 */
const PROJECTS = {
  piccolino: {
    dir: 'PICCOLINO', name: 'Piccolino',
    cover: ['mockup camiseta piccolino.png', 'Integrante con camiseta Piccolino, acostada sobre fondo blanco'],
    gallery: [
      ['Piccolino ilustracion.png', 'Ilustración del perro salchicha de Piccolino corriendo'],
      ['CARRU PICCOLINO/brandeo .png', 'Marca Piccolino en verde sobre fondo amarillo'],
      ['CARRU PICCOLINO/Mesa de trabajo 1 copia 2.png', 'Cartel de calle con la marca Piccolino'],
      ['mockup signal piccolino.png', 'Cartel Piccolino sobre el pavimento'],
      ['mockup camiseta y hoodie.png', 'Camiseta y hoodie Piccolino sobre el pasto'],
      ['CARRU PICCOLINO/Mesa de trabajo 1 copia 4.png', 'Camiseta y hoodie sobre fondo azul con forma de nube'],
      ['mockup tape piccolino.png', 'Cintas de embalaje con la marca Piccolino'],
      ['CARRU PICCOLINO/Mesa de trabajo 1 copia.png', 'Cintas Piccolino sobre ilustración en naranja'],
      ['CARRU PICCOLINO/Mesa de trabajo 1.png', 'Persona con perros frente al nombre Piccolino'],
      ['CARRU PICCOLINO/Mesa de trabajo 5.png', 'Caniche probando un vasito amarillo de Piccolino'],
      ['CARRU PICCOLINO/Mesa de trabajo 1 copia 3.png', 'Collage de fotos de perros con la marca Piccolino'],
      ['storys piccolino/Mesa de trabajo 5.png', 'Historia de Instagram con dálmata', 'stories'],
      ['storys piccolino/Mesa de trabajo 5_1.png', 'Historia de Instagram con perro con pañuelo rosa', 'stories'],
      ['storys piccolino/Mesa de trabajo 5_2.png', 'Historia de Instagram con perro salchicha', 'stories'],
      ['storys piccolino/Mesa de trabajo 5_3.png', 'Historia de Instagram con perro pastor', 'stories'],
    ],
  },
  'mart-bakery': {
    dir: 'MART BAKERY', name: 'Mart Bakery',
    cover: ['MART CARRU/Copia de mart mp3.png', 'Vaso de Mart Bakery con postre de chocolate sobre una mesa de madera'],
    gallery: [
      ['LOGOS/LOGOTIPOS/MART - Logo 1.png', 'Logo Mart Bakery en azul claro sobre chocolate'],
      ['LOGOS/LOGOTIPOS/MART - Logo 4.png', 'Logo Mart Bakery en crema sobre bordó'],
      ['MART CARRU/Copia de mart mp1.png', 'Bandeja de medialunas con tarjeta Mart'],
      ['MART CARRU/Copia de mart mp2.png', 'Delantal con el logo de Mart Bakery'],
      ['MART CARRU/Copia de mart mp4.png', 'Toldo azul con el logo de Mart Bakery'],
      ['MART CARRU/Copia de mart mp5.png', 'Panadero con remera de Mart Bakery'],
      ['MART CARRU/POST CRUDO S1 VID.png', 'Tortas con stickers ilustrados de Mart'],
      ['MART CARRU/POST CRUDO S3 VID.png', 'Bandeja de masas con stickers de Mart'],
      ['MART CARRU/POST CRUDO S5.png', 'Porciones de torta en cajas triangulares de Mart'],
      ['MART CARRU/POST CRUDO S6.png', 'Café para llevar con vaso de Mart sobre la vereda'],
      ['MART CARRU/POST CRUDO S7.png', 'Porción de torta sobre mantel con el logo Mart'],
      ['MART CARRU/POST CRUDO S8.png', 'Dos personas llevando cajas de Mart Bakery'],
      ['MART CARRU/POST CRUDO S9.png', 'Cajas amarillas de Mart Bakery con un bollo encima'],
      ['mockups/Brand Guidelines Mart Bakery (1).png', 'Set de stickers ilustrados de tortas'],
    ],
  },
  miga: {
    dir: 'MIGA', name: 'Miga',
    cover: ['Miga MP3.png', 'Fachada de Miga Panadería Colombiana con la marca en la vidriera'],
    gallery: [
      ['1x/2.png', 'Afiche de Miga con modelo mordiendo un pan'],
      ['1x/3.png', 'Entrada de Miga con toldo y letrero'],
      ['1x/4.png', 'Letrero colgante de Miga'],
      ['1x/5.png', 'Persona comiendo pan frente al local de Miga'],
      ['1x/6.png', 'Vidriera de Miga con el isotipo'],
      ['MIGA PANADERIA COLOMBIANA/Logo/Logo Muñequita.png', 'Isotipo de Miga: una niña con pañuelo'],
      ['MIGA PANADERIA COLOMBIANA/Logo/Marcas de Agua/Muñequita Marca de Agua.png', 'Isotipo de Miga con contorno crema'],
      ['MIGA PANADERIA COLOMBIANA/Recurso Vidriera.png', 'Marca de Miga en composición circular'],
      ['1x/1.png', 'Lista de precios de Miga sobre masa de croissant'],
      ['Receipt MIGA PNG.png', 'Lista de precios de Miga'],
      ['Miga MP2.png', 'Letrero colgante de Miga sobre una fachada'],
      ['Miga MP1.png', 'Fachada de Miga con persianas verdes'],
    ],
  },
  'nube-skin': {
    dir: 'NUBE SKIN', name: 'Nube Skin',
    cover: ['PORTADA WEB NUBE.png', 'Logo Nube Skin en 3D perlado sobre un cielo de nubes al atardecer'],
    gallery: [
      ['LOGOS + VARIACIONES/1x/1x/Mesa de trabajo 1 copia 2.png', 'Monograma NS en 3D sobre azul'],
      ['LOGOS + VARIACIONES/1x/LOGO PRINCIPAL.png', 'Logo Nube Skin en 3D perlado sobre azul'],
      ['LOGOS + VARIACIONES/1x/1x/Mesa de trabajo 1_1.png', 'Estrella perlada de la marca'],
      ['LOGOS + VARIACIONES/1x/LOGO SECUNDARIO.png', 'Monograma NS en perla'],
      ['NUBESKIN (ARCHIVOS IMPORTANTES)/MOODBOARD.png', 'Moodboard de Nube Skin'],
      ['POSTS/1.png', 'Persona en la bañera con el logo Nube Skin'],
      ['POSTS/1x/2.png', 'Rostro con mascarilla y pincel, para el lanzamiento'],
      ['POSTS/1x/4.png', 'Piel con gotas de agua y el logo Nube Skin'],
      ['POSTS/3.png', 'Hombro mojado con el logo Nube Skin'],
      ['POSTS/1x/3.png', 'Pieza "coming soon" para redes'],
      ['LOGOS + VARIACIONES/1x/1x/Mesa de trabajo 1 copia.png', 'Pieza de redes: ¿cómo comprar?'],
      ['LOGOS + VARIACIONES/1x/1x/Mesa de trabajo 1.png', 'Pieza de redes: newbies'],
    ],
  },
  archetype: {
    dir: 'ARCHETYPE', name: 'Archetype',
    cover: ['ARCHETYPE BC.png', 'Tarjetas rojas de Archetype dispersas sobre fondo claro'],
    gallery: [
      ['1x/Recurso 3.png', 'Logo Archetype en negro'],
      ['1x/Mesa de trabajo 3 copia 3.png', 'Tarjetas de Archetype sobre fotografía de arquitectura'],
      ['1x/Mesa de trabajo 3 copia.png', 'Afiche de Archetype con plástico arrugado'],
      ['1x/Mesa de trabajo 3.png', 'Collage de un edificio con la marca Archetype'],
      ['1x/Mesa de trabajo 3 copia 4.png', 'Afiche con arquitectura curva y el logo Archetype'],
      ['1x/portda 2.png', 'Afiche con figura bajo un edificio'],
      ['1x/portda 3.png', 'Silueta de edificio blanca sobre fotografía en blanco y negro'],
      ['Archetype poster.png', 'Afiche de Archetype con plástico sobre fondo claro'],
      ['1x/efecto emnboss.png', 'Letra A de la marca Archetype'],
      ['archetype1.png', 'Historia de Instagram sobre interior de piedra', 'stories'],
      ['archetype2.png', 'Historia de Instagram sobre una mesa de dibujo', 'stories'],
      ['archetype3.png', 'Historia de Instagram con retrato de persona de negro', 'stories'],
      ['archetype4.png', 'Historia de Instagram sobre concreto', 'stories'],
      ['archetype5.png', 'Historia de Instagram sobre un café de diseño', 'stories'],
    ],
    video: ['ARCHETYPE/1x/Secuencia archetype.mp4', 'secuencia.mp4'],
  },
  malcriada: {
    dir: 'MALCRIADA FOTOS', name: 'Malcriada',
    cover: ['DSC08255.jpg', 'Porción de torta de zanahoria sobre una mesa de madera junto a la ventana'],
    gallery: [
      ['DSC08219.jpg', 'Mesa de mármol con torta, bebida y rol de canela'],
      ['DSC08226.jpg', 'Primer plano de la torta de zanahoria'],
      ['DSC08230(1).jpg', 'Rol de canela y café con leche junto al cartel de neón'],
      ['DSC08240.jpg', 'Porción de torta de zanahoria con naranja deshidratada'],
      ['DSC08243.jpg', 'Bebida roja con rodaja de naranja'],
      ['DSC08245(1).jpg', 'Café con leche y bebida con naranja'],
      ['DSC08250.jpg', 'Pared del local con ilustración y frase'],
      ['DSC08251.jpg', 'Torta de zanahoria de frente'],
      ['DSC08262.jpg', 'Persona sonriendo junto a la ventana con su torta'],
      ['DSC08263.jpg', 'Persona en el local con torta y bebida'],
      ['DSC08252.jpg', 'Torta de zanahoria sobre la barra'],
    ],
  },
  'da-vinci': {
    dir: 'Clínica Dental Da Vinci', name: 'Clínica Dental Da Vinci',
    cover: ['Logo & Variations/Imagotype White wBG.png', 'Logo de Clínica Dental Da Vinci en blanco sobre azul marino'],
    gallery: [
      ['Logo & Variations/Imagotype Blue wBG.png', 'Logo horizontal de Clínica Dental Da Vinci en azul'],
      ['Logo & Variations/Isotype Blue wBG.png', 'Isotipo: una muela con el hombre de Vitruvio'],
      ['Logo & Variations/Logotype Blue wBG.png', 'Tipografía de la marca Clínica Dental Da Vinci'],
      ['Logo & Variations/Logotype White wBG.png', 'Tipografía de la marca en blanco sobre azul'],
      ['Logo & Variations/isotype White wBG.png', 'Isotipo en blanco sobre azul marino'],
      ['posts/4 tips bucodentales/1.png', 'Carrusel de tips bucodentales, lámina 1 de 6'],
      ['posts/4 tips bucodentales/2.png', 'Carrusel de tips bucodentales, lámina 2 de 6'],
      ['posts/4 tips bucodentales/3.png', 'Carrusel de tips bucodentales, lámina 3 de 6'],
      ['posts/4 tips bucodentales/4.png', 'Carrusel de tips bucodentales, lámina 4 de 6'],
      ['posts/4 tips bucodentales/5.png', 'Carrusel de tips bucodentales, lámina 5 de 6'],
      ['posts/4 tips bucodentales/6.png', 'Carrusel de tips bucodentales, lámina 6 de 6'],
      ['posts/Platanazo y Fresitaen la clinica/1.png', 'Post de Platanazo y Fresita en la clínica, lámina 1 de 2'],
      ['posts/Platanazo y Fresitaen la clinica/2.png', 'Post de Platanazo y Fresita en la clínica, lámina 2 de 2'],
      ['posts/Post Informativo Carrusel #1 CDV/1.png', 'Carrusel informativo de la clínica, lámina 1 de 3'],
      ['posts/Post Informativo Carrusel #1 CDV/2.png', 'Carrusel informativo de la clínica, lámina 2 de 3'],
      ['posts/Post Informativo Carrusel #1 CDV/3.png', 'Carrusel informativo de la clínica, lámina 3 de 3'],
      ['storys/Platanazo y Fresita sin turno.png', 'Historia de Instagram: Platanazo y Fresita sin turno', 'stories'],
    ],
    video: ['Clínica Dental Da Vinci/storys/clinica davinci.mp4', 'reel.mp4'],
  },
  anma: {
    dir: 'ANMA BEAUTY', name: 'ANMA Beauty',
    cover: ['Logo_Monograma/LOGO/PRINCIPAL/ANMA 3.png', 'Logo ANMA Beauty en verde lima sobre azul pizarra'],
    gallery: [
      ['Logo_Monograma/LOGO/PRINCIPAL/ANMA 1.png', 'Logo ANMA Beauty en azul sobre lima'],
      ['Logo_Monograma/LOGO/PRINCIPAL/ANMA 2.png', 'Logo ANMA Beauty en azul sobre celeste'],
      ['Logo_Monograma/LOGO/PRINCIPAL/ANMA 4.png', 'Logo ANMA Beauty en celeste sobre azul'],
      ['Logo_Monograma/LOGO/PRINCIPAL/ANMA 5.png', 'Logo ANMA Beauty en crema sobre azul'],
      ['Logo_Monograma/LOGO/PRINCIPAL/ANMA 7.png', 'Logo ANMA Beauty en azul sobre crema'],
      ['Logo_Monograma/LOGO/SECUNDARIO/S ANMA 2.png', 'Monograma anma en azul sobre lima'],
      ['Logo_Monograma/LOGO/SECUNDARIO/S ANMA 4.png', 'Monograma anma en lima sobre azul'],
      ['Logo_Monograma/LOGO/SECUNDARIO/S ANMA 6.png', 'Monograma anma en blanco sobre azul'],
      ['Logo_Monograma/LOGO/SECUNDARIO/S ANMA 7.png', 'Monograma anma en azul sobre crema'],
      ['Logo_Monograma/LOGO/SECUNDARIO/S ANMA 1.png', 'Monograma anma en azul sobre celeste'],
      ['Logo_Monograma/LOGO/SECUNDARIO/S ANMA 5.png', 'Monograma anma en crema sobre azul'],
      ['Anuncio de bruma Matifix flotante.png', 'Anuncio de la bruma Matifix: modelo con el frasco rodeada de frascos flotando'],
      ['Bruma Matificante Anma en Azul.png', 'Frasco de bruma Matifix sobre una bandeja metálica y fondo azul'],
      ['Bruma de spray con botella ámbar.png', 'Primer plano del frasco Matifix rociando la bruma'],
      ['Bruma dorada al aire libre.png', 'Persona rociándose la bruma Matifix al aire libre'],
      ['Bruma mate en bolso de cuero.png', 'Mano guardando el frasco Matifix en un bolso de cuero'],
      ['Retrato editorial con bruma fijadora anma.png', 'Retrato editorial con el frasco Matifix en la mano'],
      ['Retrato editorial con spray Matifix y bolso lima.png', 'Retrato con el frasco Matifix y un bolso verde lima'],
      ['Retrato editorial con spray matificante.png', 'Retrato con gafas de sol sosteniendo el frasco Matifix'],
      ['Spray MATIFIX en bolsillo de mezclilla anma.png', 'Frasco Matifix en el bolsillo de un jean con llavero de corazón'],
      ['posteo 1.png', 'Historia de Instagram: la belleza no tiene que ser complicada', 'stories'],
    ],
  },
};

const only = process.argv.slice(2);
const pick = (files, dir, i) => (typeof i === 'string' ? path.join(dir, i) : files[i]);
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

async function emit(file, dest, { max, quality }) {
  const out = await sharp(file, { limitInputPixels: false }).rotate()
    .resize({ width: max, height: max, fit: 'inside', withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(dest);
  return { w: out.width, h: out.height, kb: Math.round(out.size / 1024) };
}

const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
let totalKb = 0;
for (const [slug, cfg] of Object.entries(PROJECTS)) {
  if (only.length && !only.includes(slug)) continue;
  const dir = path.join(SRC, cfg.dir);
  const files = walk(dir).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
  const outDir = path.join(OUT, slug);
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });
  const m = { name: cfg.name, gallery: [] };

  const [ci, calt] = cfg.cover;
  const c = await emit(pick(files, dir, ci), path.join(outDir, 'cover.webp'), { max: 2000, quality: 80 });
  m.cover = { src: `/proyectos/${slug}/cover.webp`, w: c.w, h: c.h, alt: calt };
  totalKb += c.kb;

  let n = 1;
  for (const [i, alt, group] of cfg.gallery) {
    const name = `${String(n++).padStart(2, '0')}.webp`;
    const r = await emit(pick(files, dir, i), path.join(outDir, name), { max: 1500, quality: 78 });
    m.gallery.push({ src: `/proyectos/${slug}/${name}`, w: r.w, h: r.h, alt, ...(group ? { group } : {}) });
    totalKb += r.kb;
  }
  if (cfg.video) {
    const [from, to] = cfg.video;
    fs.copyFileSync(path.join(SRC, from), path.join(outDir, to));
    m.video = { src: `/proyectos/${slug}/${to}` };
  }
  manifest[slug] = m;
  console.log(slug.padEnd(12), `${m.gallery.length + 1} imágenes`);
}
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`listo · ${Math.round(totalKb / 1024)} MB de imágenes · ${MANIFEST}`);
