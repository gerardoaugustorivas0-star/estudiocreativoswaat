// ── Galería de trabajos reales de SWAAT ──
// Uso: <div data-gallery data-limit="6" data-only="Cocinas,Closets" data-filters></div>
window.SWAAT_TRABAJOS = [
  { img: 'cocina-blanca-isla-nogal', cat: 'Cocinas', titulo: 'Cocina blanca con isla en nogal', texto: 'Gabinetes blancos hasta el techo, horno empotrado y una isla de listones en tono nogal.' },
  { img: 'cocina-gris-isla', cat: 'Cocinas', titulo: 'Cocina gris con isla de mármol', texto: 'Distribución en U, isla con frente acanalado, tiradores dorados e iluminación en el cielo raso.' },
  { img: 'cocina-verde-madera', cat: 'Cocinas', titulo: 'Cocina verde y madera', texto: 'Columnas verdes, gabinetes en madera clara, botellero y barra con frente de listones.' },
  { img: 'cocina-madera-granito', cat: 'Cocinas', titulo: 'Cocina en madera con granito', texto: 'Acabado madera con luz LED bajo los gabinetes, tope de granito y espacio para nevera doble.' },
  { img: 'cocina-nogal-lineal', cat: 'Cocinas', titulo: 'Cocina en nogal', texto: 'Puertas lisas sin tiradores visibles, repisas iluminadas y espacio para estufa de 30".' },
  { img: 'cocina-blanca-en-l', cat: 'Cocinas', titulo: 'Cocina blanca en L', texto: 'Gabinetes blancos con tiradores negros, tope blanco y salpicadero negro en vidrio.' },
  { img: 'cocina-madera-tradicional', cat: 'Cocinas', titulo: 'Cocina de madera estilo clásico', texto: 'Puertas con marco, esquinero abierto, gaveteros y columna para nevera empotrada.' },
  { img: 'cocina-verde-oscuro', cat: 'Cocinas', titulo: 'Remodelación de cocina en verde', texto: 'De lo anticuado a excepcional: verde mate, tope negro, repisas abiertas y detalles en madera.' },
  { img: 'walk-in-closet', cat: 'Closets', titulo: 'Walk-in closet en roble claro', texto: 'Módulos abiertos con repisas y barras para colgar, aprovechando cada esquina.' },
  { img: 'habitacion-infantil-blanca', cat: 'Habitaciones', titulo: 'Habitación infantil', texto: 'Armario de dos puertas y cambiador con seis gavetas, en blanco con tiradores dorados.' },
  { img: 'mueble-tv-iluminado', cat: 'Salas', titulo: 'Mueble de TV flotante con repisas iluminadas', texto: 'Paneles de pared, repisas con luz LED y mueble flotante en nogal con gavetas.' },
  { img: 'centro-entretenimiento-nogal', cat: 'Salas', titulo: 'Centro de entretenimiento en nogal', texto: 'Mueble de TV con frente de listones, repisas flotantes y mesa de centro a juego.' },
  { img: 'vanity-doble-madera', cat: 'Baños', titulo: 'Vanity doble en madera', texto: 'Mueble flotante con dos lavamanos, puertas laterales y repisas abiertas al centro.' }
];

(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const src = t => 'trabajos/' + t.img + '.jpg';
  const all = window.SWAAT_TRABAJOS;

  // Visor a pantalla completa (uno para toda la página)
  let viewer, list = [], pos = 0;
  function ensureViewer() {
    if (viewer) return;
    document.body.insertAdjacentHTML('beforeend', `
      <dialog class="gal-viewer" id="gal-viewer" aria-label="Foto del trabajo">
        <button class="gal-btn gal-close" type="button" aria-label="Cerrar">×</button>
        <button class="gal-btn gal-prev" type="button" aria-label="Anterior">‹</button>
        <figure><img alt=""><figcaption><strong></strong><span></span></figcaption></figure>
        <button class="gal-btn gal-next" type="button" aria-label="Siguiente">›</button>
      </dialog>`);
    viewer = document.getElementById('gal-viewer');
    viewer.querySelector('.gal-close').addEventListener('click', () => viewer.close());
    viewer.querySelector('.gal-prev').addEventListener('click', () => show(pos - 1));
    viewer.querySelector('.gal-next').addEventListener('click', () => show(pos + 1));
    viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(pos - 1); if (e.key === 'ArrowRight') show(pos + 1); });
  }
  function show(i) {
    pos = (i + list.length) % list.length;
    const t = list[pos];
    const img = viewer.querySelector('img'); img.src = src(t); img.alt = t.titulo;
    viewer.querySelector('figcaption strong').textContent = t.titulo;
    viewer.querySelector('figcaption span').textContent = t.texto;
  }

  document.querySelectorAll('[data-gallery]').forEach(box => {
    const only = (box.dataset.only || '').split(',').map(s => s.trim()).filter(Boolean);
    const limit = parseInt(box.dataset.limit || '0', 10);
    const base = only.length ? all.filter(t => only.includes(t.cat)) : all;
    const cats = [...new Set(base.map(t => t.cat))];
    let current = 'Todos';
    box.classList.add('gal');
    box.innerHTML = (box.hasAttribute('data-filters') && cats.length > 1
      ? `<div class="gal-filters" role="group" aria-label="Filtrar trabajos">${['Todos', ...cats].map(c => `<button type="button" data-c="${esc(c)}"${c === 'Todos' ? ' class="on"' : ''}>${esc(c)}</button>`).join('')}</div>` : '') +
      '<div class="gal-grid"></div>';
    const grid = box.querySelector('.gal-grid');
    function render() {
      let items = current === 'Todos' ? base : base.filter(t => t.cat === current);
      if (limit) items = items.slice(0, limit);
      grid.innerHTML = items.map((t, i) => `
        <button class="gal-item" type="button" data-i="${i}">
          <img src="${src(t)}" alt="${esc(t.titulo)}" loading="lazy">
          <span class="gal-cap"><em>${esc(t.cat)}</em>${esc(t.titulo)}</span>
        </button>`).join('');
      grid._items = items;
    }
    box.addEventListener('click', e => {
      const f = e.target.closest('[data-c]');
      if (f) { current = f.dataset.c; box.querySelectorAll('[data-c]').forEach(b => b.classList.toggle('on', b === f)); render(); return; }
      const it = e.target.closest('.gal-item');
      if (it) { ensureViewer(); list = grid._items; show(+it.dataset.i); viewer.showModal(); }
    });
    render();
  });
})();
