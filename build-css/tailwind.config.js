/** Misma configuración que antes vivía en cada página como `tailwind.config = {…}`.
 *  Tailwind revisa estos archivos, encuentra las clases que se usan y genera
 *  SOLO ese CSS (unos KB) en ../assets/site.css. */
module.exports = {
  content: ['../index.html', '../pos.html', '../pos-demo.js', '../privacidad.html', '../terminos.html'],
  theme: { extend: {
    fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], serif: ['Playfair Display', 'Georgia', 'serif'], mono: ['JetBrains Mono', 'monospace'] },
    colors: { ink: '#000000', smoke: '#9ca3af' }
  } }
}
