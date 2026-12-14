// ── Datos de contacto de SWAAT (se configuran en config.js) ──
const CFG = window.SWAAT_CONFIG || {};
const BASE = document.documentElement.dataset.base || '';   // '../' en las páginas de muebles
window.SWAAT = {
  config: CFG,
  whatsapp: CFG.whatsapp || '18097864296',
  telefonoVisible: CFG.telefonoVisible || '809-786-4296',
  waLink(msg) { return 'https://wa.me/' + this.whatsapp + (msg ? '?text=' + encodeURIComponent(msg) : ''); },
  waOpen(msg) {
    this.lastMessage = msg;
    this.guardar({ tipo: 'whatsapp', mensaje: msg });
    this.track('Lead');
    window.open(this.waLink(msg), '_blank', 'noopener');
    this.avisoEnvio(msg);
  },
  // Aviso por si WhatsApp no se abre: copiar el mensaje o llamar
  avisoEnvio(msg) {
    let box = document.getElementById('wa-help');
    if (!box) {
      document.body.insertAdjacentHTML('beforeend', `<div class="wa-help" id="wa-help" role="status"><p><strong>Abrimos WhatsApp con tu mensaje.</strong> ¿No se abrió?</p><div><button type="button" class="btn btn-light" id="wa-copy">Copiar mensaje</button><a class="btn btn-light" href="tel:+${this.whatsapp}">Llamar al ${this.telefonoVisible}</a><button type="button" class="wa-help-x" aria-label="Cerrar">×</button></div></div>`);
      box = document.getElementById('wa-help');
      box.querySelector('.wa-help-x').addEventListener('click', () => box.classList.remove('show'));
      box.querySelector('#wa-copy').addEventListener('click', async e => {
        const b = e.currentTarget;
        try { await navigator.clipboard.writeText(SWAAT.lastMessage); b.textContent = '¡Copiado! Pégalo en WhatsApp'; }
        catch (err) { const t = document.createElement('textarea'); t.value = SWAAT.lastMessage; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); b.textContent = '¡Copiado!'; } catch (x) { b.textContent = 'No se pudo copiar'; } t.remove(); }
      });
    }
    box.querySelector('#wa-copy').textContent = 'Copiar mensaje';
    box.classList.add('show');
    clearTimeout(this._helpT); this._helpT = setTimeout(() => box.classList.remove('show'), 15000);
  },
  // Copia de respaldo de cada cotización (solo si hay formEndpoint en config.js)
  guardar(datos) {
    if (!CFG.formEndpoint) return;
    try {
      fetch(CFG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.assign({ pagina: location.pathname, fecha: new Date().toISOString() }, datos)), keepalive: true }).catch(() => {});
    } catch (e) {}
  },
  // Medición: registra el evento si Google Analytics o Meta Pixel están activos
  track(evento) {
    try { if (window.gtag) gtag('event', evento === 'Lead' ? 'generate_lead' : evento); } catch (e) {}
    try { if (window.fbq) fbq('track', evento); } catch (e) {}
  }
};

// Medición de visitas (solo si hay IDs en config.js)
if (CFG.googleAnalytics) {
  const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CFG.googleAnalytics); document.head.appendChild(s);
  window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', CFG.googleAnalytics);
}
if (CFG.metaPixel) {
  !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', CFG.metaPixel); fbq('track', 'PageView');
}

// Contacto y redes en el pie de página (lo que esté vacío no se muestra)
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const extra = [];
  if (CFG.correo) extra.push(`<a href="mailto:${esc(CFG.correo)}">${esc(CFG.correo)}</a>`);
  if (CFG.direccion) extra.push(CFG.googleMaps ? `<a href="${esc(CFG.googleMaps)}" target="_blank" rel="noopener">${esc(CFG.direccion)}</a>` : esc(CFG.direccion));
  else if (CFG.googleMaps) extra.push(`<a href="${esc(CFG.googleMaps)}" target="_blank" rel="noopener">Ver ubicación en el mapa</a>`);
  if (CFG.horario) extra.push(esc(CFG.horario));
  const redes = [['instagram', 'Instagram'], ['facebook', 'Facebook'], ['tiktok', 'TikTok']].filter(([k]) => CFG[k]);
  document.querySelectorAll('.footer-grid > div:last-child').forEach(col => {
    if (extra.length) col.insertAdjacentHTML('beforeend', `<p>${extra.join('<br>')}</p>`);
    if (redes.length) col.insertAdjacentHTML('beforeend', `<p class="social">${redes.map(([k, n]) => `<a href="${esc(CFG[k])}" target="_blank" rel="noopener">${n}</a>`).join('')}</p>`);
  });
  const legal = document.querySelector('.legal');
  if (legal && !legal.querySelector('[href$="privacidad.html"]')) legal.insertAdjacentHTML('beforeend', `<span><a href="${BASE}privacidad.html">Política de privacidad</a></span>`);
  // Garantía: donde haya [data-garantia]
  document.querySelectorAll('[data-garantia]').forEach(el => { if (CFG.garantia) el.textContent = CFG.garantia; else el.closest('[data-garantia-wrap]')?.remove(); });
  // Opiniones de clientes: la sección se muestra solo si hay testimonios
  document.querySelectorAll('[data-testimonios]').forEach(box => {
    const t = CFG.testimonios || [];
    const sec = box.closest('section');
    if (!t.length) { if (sec) sec.hidden = true; return; }
    box.innerHTML = t.map(o => `<figure class="testi"><blockquote>“${esc(o.texto)}”</blockquote><figcaption><strong>${esc(o.nombre)}</strong>${o.lugar ? ' · ' + esc(o.lugar) : ''}${o.trabajo ? `<span>${esc(o.trabajo)}</span>` : ''}</figcaption></figure>`).join('');
  });
  // Botón «Déjanos tu opinión»: reseña en Google si hay enlace; si no, WhatsApp
  document.querySelectorAll('[data-opinion]').forEach(el => {
    el.href = CFG.enlaceResenas || SWAAT.waLink('Hola SWAAT, quiero dejar mi opinión sobre el trabajo que me hicieron:\n\nNombre:\nSector:\nTrabajo (cocina, closet, mueble…):\nMi opinión:\n\n¿Puedo aparecer en su página web? (sí/no)');
    el.target = '_blank'; el.rel = 'noopener';
  });
  // Instagram destacado: donde haya [data-instagram]
  document.querySelectorAll('[data-instagram]').forEach(el => { if (CFG.instagram) { el.href = CFG.instagram; el.hidden = false; } else el.hidden = true; });
})();

const menu=document.querySelector('.menu'),mobile=document.querySelector('.mobile-nav');if(menu&&mobile)menu.addEventListener('click',()=>{const open=mobile.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const layers=document.querySelectorAll('[data-parallax]');let ticking=false;const render=()=>{layers.forEach(layer=>{const speed=Number(layer.dataset.parallax||.15),rect=layer.parentElement.getBoundingClientRect(),offset=(rect.top-innerHeight/2)*speed;layer.style.transform=`translate3d(0,${offset}px,0) scale(1.04)`});ticking=false};addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(render);ticking=true}},{passive:true});render()}

// Formulario de contacto → WhatsApp
const form=document.querySelector('#contact-form');
if(form)form.addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(form),result=document.querySelector('#form-result');
  if(SWAAT.cotizar){
    // Formulario completo de cotización, con lo que ya escribió el cliente
    SWAAT.cotizar({tipo:data.get('project')==='Cocina modular'?'cocina':'producto',titulo:data.get('project'),resumen:[data.get('details')]});
    const q=document.querySelector('#quote-form');if(q&&!q.elements.nombre.value)q.elements.nombre.value=data.get('name');
    result.textContent='Completa los datos de la cotización para enviarla por WhatsApp.';
  }else{
    SWAAT.waOpen(`Hola SWAAT, soy ${data.get('name')}.\nMe interesa: ${data.get('project')}.\n${data.get('details')}`);
    result.textContent='Abrimos WhatsApp con tu mensaje listo. Solo pulsa Enviar.';
  }
  result.classList.add('show');
});

// Enlaces genéricos a WhatsApp: <a data-wa="mensaje opcional">
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=SWAAT.waLink(a.dataset.wa||'Hola SWAAT, quiero información.');a.target='_blank';a.rel='noopener'});

// Botón flotante de WhatsApp en todas las páginas
(()=>{
  const b=document.createElement('a');
  b.className='wa-float';
  b.href=SWAAT.waLink('Hola SWAAT, quiero información sobre sus muebles.');
  b.target='_blank';b.rel='noopener';
  b.setAttribute('aria-label','Escríbenos por WhatsApp');
  b.innerHTML='<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.5 5.6 4.9 2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4Z"/></svg><span>WhatsApp</span>';
  document.body.appendChild(b);
})();

// Ficha de un mueble (páginas en /muebles/): cotizar o añadir a la cotización
(() => {
  const P = window.SWAAT_PRODUCTO; if (!P) return;
  const box = document.querySelector('[data-producto]'); if (!box) return;
  const $ = s => box.querySelector(s);
  const fmt = n => 'RD$' + Number(n).toLocaleString('en-US');
  const COLOR0 = 'Como se ve en la imagen';
  if ((CFG.enStock || []).includes(P.id)) $('.pdp-plazo').innerHTML = '<strong>Disponible: entrega inmediata.</strong>';
  const qty = () => Math.max(1, Math.min(20, parseInt($('.pdp-qty').value, 10) || 1));
  const line = n => `${n} × ${P.nombre} — ${fmt(P.precio * n)}` + ($('.pdp-color').value !== COLOR0 ? ` · Color: ${$('.pdp-color').value}` : '') + ($('.pdp-note').value.trim() ? ` · Cambios: ${$('.pdp-note').value.trim()}` : '');
  $('.pdp-quote').addEventListener('click', () => {
    const n = qty();
    if (SWAAT.cotizar) SWAAT.cotizar({ tipo: 'catalogo', titulo: P.nombre, resumen: [line(n), 'Medidas: ' + P.dims], total: P.precio * n });
    else SWAAT.waOpen('Hola SWAAT, me interesa: ' + line(n));
  });
  $('.pdp-add').addEventListener('click', () => {
    let items = [];
    try { items = JSON.parse(localStorage.getItem('swaat-cotizacion') || '[]'); } catch (e) {}
    const nota = $('.pdp-note').value.trim(), color = $('.pdp-color').value;
    const ex = items.find(i => i.id === P.id && (i.nota || '') === nota && (i.color || '') === color);
    if (ex) ex.qty = Math.min(20, ex.qty + qty()); else items.push({ id: P.id, qty: qty(), nota, color });
    try { localStorage.setItem('swaat-cotizacion', JSON.stringify(items)); } catch (e) {}
    const r = $('.pdp-result'); r.innerHTML = `Añadido a tu cotización. <a href="${BASE}catalogo.html?cotizacion=1">Ver mi cotización</a>`; r.classList.add('show');
  });
})();
