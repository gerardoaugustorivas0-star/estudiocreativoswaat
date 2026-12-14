// ══════════════════════════════════════════════════════════════════
//  CONFIGURACIÓN DE SWAAT — este es el único archivo que hay que tocar
//  para activar redes, opiniones, precios base, stock y más.
//  Todo lo que esté vacío ('' o null o []) simplemente NO se muestra.
// ══════════════════════════════════════════════════════════════════
window.SWAAT_CONFIG = {

  // ── Contacto ──
  whatsapp: '18097864296',              // con el 1 delante
  telefonoVisible: '809-786-4296',
  correo: '',                            // ej.: 'ventas@swaat.com.do'
  direccion: '',                         // ej.: 'Av. Charles de Gaulle #12, Santo Domingo Este'
  googleMaps: '',                        // enlace "Compartir" de Google Maps del taller
  horario: '',                           // ej.: 'Lunes a viernes 8:00 a 6:00 · Sábados 8:00 a 1:00'

  // ── Redes sociales (enlace completo) ──
  instagram: '',                         // ej.: 'https://www.instagram.com/swaat.estudio'
  facebook: '',
  tiktok: '',

  // ── Garantía (texto corto; vacío = no se menciona) ──
  garantia: '',                          // ej.: '1 año en herrajes y estructura'

  // ── Muebles del catálogo con ENTREGA INMEDIATA (ids de catalogo-data.js) ──
  //    ej.: ['cama-tarva', 'mesita-tarva', 'mesa-lisabo']
  enStock: [],

  // ── Precios base para estimar cocinas y proyectos de empresas (RD$) ──
  //    null = se muestra "se cotiza según planos"
  preciosBase: {
    cocina: { 'Compacta': null, 'Esencial': null, 'Amplia': null },   // precio por cocina completa
    closetPorHabitacion: null,
    puertaInterior: null,          // con marco y herrajes
    puertaPrincipal: null,
    vanity: null                   // mueble de baño
  },

  // ── Opiniones de clientes (reales) ──
  //    ej.: { nombre: 'María P.', lugar: 'Naco', texto: 'Quedó perfecta…', trabajo: 'Cocina' }
  testimonios: [],

  // ── Enlace para dejar reseña en Google (opcional) ──
  //    Si está vacío, el botón «Déjanos tu opinión» abre WhatsApp.
  enlaceResenas: '',

  // ── Guardar una copia de cada cotización (opcional) ──
  //    Pega aquí la dirección de un formulario de Formspree, Getform o un
  //    script de Google Sheets. Cada cotización se enviará allí además de WhatsApp.
  formEndpoint: '',

  // ── Medición de visitas (opcional) ──
  googleAnalytics: '',                   // ej.: 'G-XXXXXXXXXX'
  metaPixel: ''                          // ej.: '123456789012345'
};
