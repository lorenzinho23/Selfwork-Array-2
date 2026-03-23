let array = [3, 5, 10, 2, 8];

let somma = array.reduce((acc, num) => acc + num);
console.log("Somma = " + somma);

let media = somma / array.length;
console.log("Media = " + media);

let valori_minori_media = array.filter((num) => num < media);
console.log("Valori minori della media = " + valori_minori_media);

console.log("I valori minori della media sono " + valori_minori_media.length);
console.log(
  "I valori maggiori della media sono " +
    (array.length - valori_minori_media.length),
);
