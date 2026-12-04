// Lee un gafete: la identificación es la línea de números y el nombre es la línea de letras justo encima.
// Recibe las líneas del OCR: [{t: texto, c: confianza 0-100, y: posición vertical}] de arriba hacia abajo.
(function (g) {
  const TITULO = /encuentro|did[aá]ctica|estad[ií]stica|probabilidad|an[aá]lisis|datos|edepa|tecnol|costa|rica|aniversario|matec|\btec\b|sobre/i;
  function separar(n) { // los dos últimos son apellidos; el resto, nombre
    const w = n.trim().split(/\s+/).filter(Boolean), k = w.length;
    if (k >= 3) return { nombre: w.slice(0, k - 2).join(' '), ap1: w[k - 2], ap2: w[k - 1] };
    if (k === 2) return { nombre: w[0], ap1: w[1], ap2: '' };
    return { nombre: w[0] || '', ap1: '', ap2: '' };
  }
  function parse(lines, minConf = 70) {
    const L = lines.map(l => ({ t: (l.t || '').replace(/[^\p{L}\p{N}\s'.-]/gu, ' ').replace(/\s+/g, ' ').trim(), c: l.c ?? 100, y: l.y || 0 })).filter(l => l.t);
    const dig = l => l.t.replace(/\D/g, '');
    const idl = L.filter(l => dig(l).length >= 5 && dig(l).length / l.t.replace(/\s/g, '').length >= 0.6).pop();
    const esNombre = l => /^[\p{L}'. -]+$/u.test(l.t) && l.t.replace(/[^\p{L}]/gu, '').length >= 3;
    const nl = idl ? L.filter(l => l.y < idl.y && esNombre(l)).pop()
      : L.filter(l => esNombre(l) && !TITULO.test(l.t) && l.t.includes(' ')).sort((a, b) => b.c - a.c)[0];
    const avisos = [], r = { id: '', nombre: '', ap1: '', ap2: '', avisos };
    if (idl) r.id = dig(idl); else avisos.push('No encontré el número de identificación.');
    if (nl && nl.c >= minConf) Object.assign(r, separar(nl.t)); else avisos.push('No pude leer el nombre (¿escrito a mano?): escríbelo tú.');
    return r;
  }
  g.parseGafete = parse; g.separarNombre = separar;
  if (typeof module !== 'undefined') module.exports = { parse, separar };
})(typeof window !== 'undefined' ? window : globalThis);
