const parse=require('./parse.js'),a=require('assert');
let r=parse('REPUBLICA DE COSTA RICA\nCEDULA DE IDENTIDAD\n1 0234 0567\nARIAS\nMORA\nANTONY JOSE\n');
a.deepStrictEqual([r.id,r.ap1,r.ap2,r.nombre],['102340567','ARIAS','MORA','ANTONY JOSE']);
r=parse('1-0234-0567\nPEREZ\nROJAS\nMARIA'); a.strictEqual(r.id,'102340567');
r=parse('PASSPORT\nP123456\nJOHN SMITH\njohn@mail.com'); a.strictEqual(r.correo,'john@mail.com'); a.strictEqual(r.id,'');
console.log('Pruebas OK');
