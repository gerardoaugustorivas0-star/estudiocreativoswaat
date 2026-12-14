// ── Formulario de cotización de SWAAT ──
// Uso: SWAAT.cotizar({ tipo: 'cocina' | 'producto' | 'catalogo', titulo: 'Cocina Compacta', resumen: ['línea', ...], total: 12345 })
// Junta todos los datos del cliente y los envía ordenados por WhatsApp.
(() => {
  const KEY = 'swaat-cliente';
  const fmt = n => 'RD$' + Number(n).toLocaleString('en-US');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const opts = list => list.map(o => `<option>${esc(o)}</option>`).join('');

  const COLORES = ['Como se ve en la imagen', 'Blanco', 'Negro', 'Gris', 'Roble claro', 'Nogal / madera oscura', 'Pino natural', 'Otro color'];
  const PLAZOS = ['Lo antes posible', 'En 1 a 2 semanas', 'En un mes', 'Más adelante', 'Solo estoy cotizando'];
  const CIUDADES = ['La Romana', 'San Pedro de Macorís', 'Higüey', 'Punta Cana / Bávaro', 'Bayahíbe / Dominicus', 'Distrito Nacional', 'Santo Domingo Este', 'Santo Domingo Norte', 'Santo Domingo Oeste', 'Santiago', 'San Cristóbal', 'Otra'];
  const PRESUPUESTOS = ['Prefiero no decirlo', 'Hasta RD$25,000', 'RD$25,000 a 50,000', 'RD$50,000 a 100,000', 'RD$100,000 a 250,000', 'Más de RD$250,000'];
  const ELECTRO = ['Estufa', 'Horno empotrado', 'Microondas', 'Nevera', 'Fregadero', 'Campana', 'Lavaplatos'];

  const html = `
  <dialog class="quote" id="quote" aria-labelledby="quote-title">
    <form class="quote-form" id="quote-form" novalidate>
      <div class="quote-head">
        <div><p class="eyebrow">Cotización SWAAT</p><h2 id="quote-title">Cuéntanos cómo lo quieres</h2></div>
        <button class="dialog-close" type="button" data-close aria-label="Cerrar">×</button>
      </div>
      <div class="quote-body">
        <section class="quote-sec">
          <h3><b>1</b> Tu pedido</h3>
          <div class="quote-summary" id="quote-summary"></div>
        </section>

        <section class="quote-sec">
          <h3><b>2</b> Personalízalo a tu gusto</h3>
          <p class="quote-help">Aunque el modelo ya esté diseñado, lo fabricamos a tu medida: cambia colores, medidas o detalles.</p>
          <div class="q-grid">
            <label class="q-field" data-tipo="cocina producto"><span>Color o acabado preferido</span><select name="color">${opts(COLORES)}</select></label>
            <label class="q-field" data-show-if="color=Otro color" data-tipo="cocina producto"><span>¿Qué color?</span><input name="colorOtro" placeholder="Ej.: gris claro, verde oliva"></label>
            <label class="q-field" data-tipo="cocina"><span>Forma de la cocina</span><select name="forma">${opts(['No estoy seguro', 'Lineal (una pared)', 'En L', 'En U', 'Con isla', 'Paralela (dos paredes)'])}</select></label>
            <label class="q-field" data-tipo="cocina"><span>Largo de la pared (cm)</span><input name="largo" inputmode="numeric" placeholder="Ej.: 300"></label>
            <label class="q-field" data-tipo="cocina"><span>Alto del techo (cm)</span><input name="techo" inputmode="numeric" placeholder="Ej.: 260"></label>
            <label class="q-field" data-tipo="cocina"><span>¿Medimos tu espacio?</span><select name="visita">${opts(['Sí, quiero una visita para medir', 'No, ya tengo las medidas'])}</select></label>
            <label class="q-field" data-tipo="producto catalogo"><span>Medidas de tu espacio (opcional)</span><input name="espacio" placeholder="Ej.: pared de 2.40 m, techo de 2.60 m"></label>
          </div>
          <fieldset class="q-checks" data-tipo="cocina"><legend>Equipos que va a llevar</legend>${ELECTRO.map(e => `<label><input type="checkbox" name="electro" value="${e}"> ${e}</label>`).join('')}</fieldset>
          <label class="q-field q-full"><span>Cambios o detalles que quieres</span><textarea name="cambios" rows="3" placeholder="Ej.: más gavetas, tiradores negros, 20 cm más ancho, otro diseño de cabecera…"></textarea></label>
        </section>

        <section class="quote-sec">
          <h3><b>3</b> Entrega e instalación</h3>
          <div class="q-grid">
            <label class="q-field"><span>¿Para cuándo lo necesitas?</span><select name="plazo">${opts(PLAZOS)}</select></label>
            <label class="q-field"><span>Entrega</span><select name="entrega">${opts(['A domicilio (incluida)', 'Lo retiro en el taller'])}</select></label>
            <label class="q-field"><span>Montaje o instalación</span><select name="montaje">${opts(['Sí, con montaje', 'Quiero saber el costo', 'No, lo monto yo'])}</select></label>
            <label class="q-field"><span>Tipo de vivienda</span><select name="vivienda">${opts(['Casa', 'Apartamento', 'Local u oficina'])}</select></label>
            <label class="q-field" data-show-if="vivienda=Apartamento"><span>Piso o nivel</span><input name="piso" inputmode="numeric" placeholder="Ej.: 3"></label>
            <label class="q-field" data-show-if="vivienda=Apartamento"><span>¿Hay ascensor?</span><select name="ascensor">${opts(['Sí', 'No'])}</select></label>
          </div>
        </section>

        <section class="quote-sec">
          <h3><b>4</b> Tus datos</h3>
          <div class="q-grid">
            <label class="q-field"><span>Nombre y apellido *</span><input name="nombre" required autocomplete="name"></label>
            <label class="q-field"><span>Teléfono o WhatsApp *</span><input name="telefono" required type="tel" inputmode="tel" autocomplete="tel" placeholder="809-000-0000"></label>
            <label class="q-field q-full"><span>Correo electrónico *</span><input name="correo" required type="email" autocomplete="email" placeholder="tucorreo@ejemplo.com"></label>
            <label class="q-field q-full"><span>Dirección (calle y número) *</span><input name="direccion" required autocomplete="street-address" placeholder="Ej.: Calle 5 #12, Edif. Las Palmas, apto 3B"></label>
            <label class="q-field"><span>Sector *</span><input name="sector" required placeholder="Ej.: Naco"></label>
            <label class="q-field"><span>Ciudad o provincia *</span><select name="ciudad" required>${opts(CIUDADES)}</select></label>
            <label class="q-field q-full"><span>Referencia (opcional)</span><input name="referencia" placeholder="Ej.: frente al colmado, portón negro"></label>
            <label class="q-field"><span>Presupuesto aproximado</span><select name="presupuesto">${opts(PRESUPUESTOS)}</select></label>
            <label class="q-field"><span>¿Cómo te contactamos?</span><select name="contacto">${opts(['WhatsApp', 'Llamada', 'Correo'])}</select></label>
            <label class="q-field"><span>Mejor horario</span><select name="horario">${opts(['Cualquier hora', 'Mañana', 'Tarde', 'Noche'])}</select></label>
          </div>
          <label class="q-remember"><input type="checkbox" name="recordar" checked> Recordar mis datos en este dispositivo</label>
        </section>
      </div>
      <div class="quote-foot">
        <p class="quote-error" id="quote-error" role="alert"></p>
        <button class="btn btn-wa" type="submit">Enviar cotización por WhatsApp</button>
        <p class="consent">Al enviar aceptas nuestra <a href="${document.documentElement.dataset.base || ''}privacidad.html" target="_blank">política de privacidad</a>.</p>
        <p class="quote-help">Te respondemos con el precio final, la disponibilidad y el costo de montaje. Pago por transferencia.</p>
      </div>
    </form>
  </dialog>`;

  let dlg, form, ctx = {};
  function build() {
    if (dlg) return;
    document.body.insertAdjacentHTML('beforeend', html);
    dlg = document.getElementById('quote');
    form = document.getElementById('quote-form');
    dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    form.addEventListener('change', toggles);
    form.addEventListener('submit', send);
    // Datos guardados del cliente
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
      Object.entries(saved).forEach(([k, v]) => { const el = form.elements[k]; if (el && typeof v === 'string') el.value = v; });
    } catch (e) {}
  }
  function toggles() {
    form.querySelectorAll('[data-show-if]').forEach(el => {
      const [k, v] = el.dataset.showIf.split('=');
      el.hidden = form.elements[k].value !== v;
    });
  }
  const val = n => (form.elements[n] && form.elements[n].value || '').trim();

  function open(c) {
    build();
    ctx = c || {};
    const tipo = ctx.tipo || 'producto';
    form.querySelectorAll('[data-tipo]').forEach(el => { el.hidden = !el.dataset.tipo.split(' ').includes(tipo); });
    document.getElementById('quote-title').textContent = tipo === 'cocina' ? 'Cotiza tu cocina a tu gusto' : 'Cuéntanos cómo lo quieres';
    const lines = (ctx.resumen || []).map(l => `<li>${esc(l)}</li>`).join('');
    document.getElementById('quote-summary').innerHTML =
      `<strong>${esc(ctx.titulo || 'Tu selección')}</strong>${lines ? `<ul>${lines}</ul>` : ''}${ctx.total ? `<p class="quote-total">Total estimado: <b>${fmt(ctx.total)}</b> <span>(incluye entrega)</span></p>` : ''}`;
    document.getElementById('quote-error').textContent = '';
    form.querySelector('.quote-foot .quote-help').textContent = 'Te respondemos con el precio final, la disponibilidad y el costo de montaje. Pago por transferencia.';
    toggles();
    dlg.showModal();
    dlg.querySelector('.quote-body').scrollTop = 0;
  }

  function send(e) {
    e.preventDefault();
    const err = document.getElementById('quote-error');
    const missing = [...form.querySelectorAll('[required]')].filter(el => !el.value.trim());
    const email = form.elements.correo;
    if (missing.length) { err.textContent = 'Completa los campos marcados con *.'; missing[0].focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { err.textContent = 'Revisa el correo electrónico.'; email.focus(); return; }
    err.textContent = '';

    const tipo = ctx.tipo || 'producto';
    const color = val('color') === 'Otro color' ? (val('colorOtro') || 'Otro color') : val('color');
    const electro = [...form.querySelectorAll('input[name="electro"]:checked')].map(i => i.value);
    const L = [];
    L.push('Hola SWAAT, quiero una cotización.', '');
    L.push('*' + (ctx.titulo || 'Mi pedido') + '*');
    (ctx.resumen || []).forEach(l => L.push('• ' + l));
    if (ctx.total) L.push('Total estimado: ' + fmt(ctx.total));
    const pIdx = L.length; L.push('', '*Personalización*');
    if (tipo !== 'catalogo') L.push('Color o acabado: ' + color);
    if (tipo === 'cocina') {
      L.push('Forma: ' + val('forma'));
      if (val('largo')) L.push('Largo de la pared: ' + val('largo') + ' cm');
      if (val('techo')) L.push('Alto del techo: ' + val('techo') + ' cm');
      if (electro.length) L.push('Equipos: ' + electro.join(', '));
      L.push('Medición: ' + val('visita'));
    }
    if (tipo !== 'cocina' && val('espacio')) L.push('Medidas del espacio: ' + val('espacio'));
    if (val('cambios')) L.push('Cambios: ' + val('cambios'));
    if (L.length === pIdx + 2) L.splice(pIdx, 2); // sin personalización: quitar el título
    L.push('', '*Entrega*');
    L.push('Plazo: ' + val('plazo'));
    L.push('Entrega: ' + val('entrega'));
    L.push('Montaje: ' + val('montaje'));
    L.push('Vivienda: ' + val('vivienda') + (val('vivienda') === 'Apartamento' ? `, piso ${val('piso') || '?'}, ascensor: ${val('ascensor')}` : ''));
    L.push('', '*Mis datos*');
    L.push('Nombre: ' + val('nombre'));
    L.push('Teléfono: ' + val('telefono'));
    L.push('Correo: ' + val('correo'));
    L.push('Dirección: ' + val('direccion') + ', ' + val('sector') + ', ' + val('ciudad'));
    if (val('referencia')) L.push('Referencia: ' + val('referencia'));
    if (val('presupuesto') !== 'Prefiero no decirlo') L.push('Presupuesto: ' + val('presupuesto'));
    L.push('Contactarme por: ' + val('contacto') + ' (' + val('horario').toLowerCase() + ')');

    try {
      if (form.elements.recordar.checked) {
        const keep = {};
        ['nombre', 'telefono', 'correo', 'direccion', 'sector', 'ciudad', 'referencia', 'vivienda', 'piso', 'ascensor', 'contacto', 'horario'].forEach(k => keep[k] = val(k));
        localStorage.setItem(KEY, JSON.stringify(keep));
      } else localStorage.removeItem(KEY);
    } catch (e) {}

    SWAAT.waOpen(L.join('\n'));
    err.textContent = '';
    form.querySelector('.quote-foot .quote-help').textContent = '¡Listo! Abrimos WhatsApp con tu cotización: solo pulsa Enviar.';
    if (typeof ctx.onSent === 'function') ctx.onSent();
  }

  window.SWAAT = window.SWAAT || {};
  window.SWAAT.cotizar = open;
})();
