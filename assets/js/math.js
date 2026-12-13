/* Matter Kitchen · the single KaTeX render helper (KaTeX 0.16.22 + mhchem, vendored, offline).
   Delimiters: \( ... \) inline and \[ ... \] display only. Never $ (it collides with prices).
   Chemistry always goes inside a delimiter with \ce{...}, e.g. \(\ce{2H2 + O2 -> 2H2O}\).
   throwOnError:false so a bad formula shows a visible .katex-error (the QA gate counts them). */
(function () {
  var OPTS = {
    delimiters: [
      { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false }
    ],
    throwOnError: false,
    strict: 'ignore',
    ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'input'],
    ignoredClasses: ['no-math']
  };
  function ready() { return !!(window.katex && window.renderMathInElement); }
  function render(el) {
    el = el || document.body;
    if (!ready()) { console.error('MKMath: KaTeX not loaded'); return el; }
    window.renderMathInElement(el, OPTS);
    return el;
  }
  // Render one LaTeX string (no delimiters) into HTML. Used by the RECIPE CODE deck, ride stems and toy readouts.
  function tex(src, display) {
    if (!window.katex) return '<span class="katex-error">' + String(src) + '</span>';
    return window.katex.renderToString(String(src), { displayMode: !!display, throwOnError: false, strict: 'ignore' });
  }
  // Shorthand for chemistry: MKMath.ce('2H2 + O2 -> 2H2O')
  function ce(src, display) { return tex('\\ce{' + src + '}', display); }
  function into(el, src, display) { el.innerHTML = tex(src, display); return el; }
  window.MKMath = { render: render, tex: tex, ce: ce, into: into, options: OPTS, version: '0.16.22' };
  document.addEventListener('DOMContentLoaded', function () {
    if (document.body && document.body.hasAttribute('data-math-auto')) render(document.body);
  });
})();
