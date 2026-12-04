// Separa el texto leído por OCR en: identificación, apellidos, nombre y correo.
(function (g) {
  function parse(text) {
    const lines = text.split('\n').map(s => s.replace(/[^\p{L}\p{N}\s@.\-]/gu, '').trim()).filter(Boolean);
    const m = text.match(/\b(\d)[\s-]?(\d{4})[\s-]?(\d{4})\b/);
    const mail = text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
    const skip = /rep[uú]blica|costa\s*rica|c[eé]dula|identidad|tribunal|supremo|elecciones|nacimiento|vence|sexo|nacionalidad|domicilio|apellido|nombre|dimex|pasaporte|passport|name|surname/i;
    const n = lines.filter(l => !/\d|@/.test(l) && l.replace(/\s/g, '').length >= 3 && !skip.test(l));
    return { id: m ? m[1] + m[2] + m[3] : '', ap1: n[0] || '', ap2: n[1] || '', nombre: n[2] || '', correo: mail ? mail[0] : '', lines };
  }
  g.parseCedula = parse;
  if (typeof module !== 'undefined') module.exports = parse;
})(typeof window !== 'undefined' ? window : globalThis);
