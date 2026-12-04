'use strict';
const fs = require('node:fs');
const crypto = require('node:crypto');
const image = fs.readFileSync('assets/logo-verde-limao-original.jpg');
const hash = crypto.createHash('sha1').update(Buffer.from('blob ' + image.length + '\0')).update(image).digest('hex');
if (image.length !== 3186 || hash !== '631571eedd8f2f76fc668f4204b37da468321141') {
  throw new Error('Logo Verde Limão não corresponde à imagem original validada');
}
console.log('OK: logotipo original intacto, 3186 bytes');
