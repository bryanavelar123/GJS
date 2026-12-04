'use strict';
const fs = require('node:fs');
const crypto = require('node:crypto');
const path = 'assets/logo-verde-limao-original.jpg';
const expected = '631571eedd8f2f76fc668f4204b37da468321141';
const expectedSize = 3186;
function gitSha(buf) {
  return crypto.createHash('sha1').update(Buffer.from('blob ' + buf.length + '\0')).update(buf).digest('hex');
}
let buf = fs.readFileSync(path);
if (gitSha(buf) !== expected) {
  if (buf.length !== expectedSize + 3) throw new Error('Logo necessita reenvio: tamanho ' + buf.length);
  let repaired = null;
  for (let i = 0; i <= buf.length - 3; i++) {
    const candidate = Buffer.concat([buf.subarray(0, i), buf.subarray(i + 3)]);
    if (gitSha(candidate) === expected) { repaired = candidate; break; }
  }
  if (!repaired) throw new Error('Não foi possível recuperar a logo original pelo checksum');
  buf = repaired;
  fs.writeFileSync(path, buf);
  console.log('Marca original recuperada com SHA verificado');
} else {
  console.log('Marca original já corresponde ao checksum esperado');
}
console.log('HORTI_LOGO_BASE64_START');
console.log(buf.toString('base64'));
console.log('HORTI_LOGO_BASE64_END');
