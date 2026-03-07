const producto = 'Monitor 20 Pulgadas ';

// .repetear te va a permitir repetir una cadena de texto...
const texto = ' en promocion'.repeat(2,4);

console.log(texto);
console.log(`${producto} ${texto} !!!`);

// Split, dividir un string

const actividad = 'estoy aprendiendo Javascrpt Moderno';
console.log(actividad.split(' '));

const hobbies = 'Leer, caminar, escuchar musica, aprender a programar';
console.log(hobbies.split(', '));

const tweet = 'aprendiendo javascript #JSModernoConJuan';
console.log(tweet.split('#'))