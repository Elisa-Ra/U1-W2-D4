/* ESERCIZIO 1
 Scrivi una funzione di nome "area", che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/

const area = function (l1, l2) {
  // per calcolare l'area del rettangolo si fa base * altezza
  let risultato = l1 * l2;
  return risultato;
};

console.log("L'area del rettangolo è: " + area(5, 10));

/* ESERCIZIO 2
 Scrivi una funzione di nome "crazySum", che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma dei due parametri, ma se il valore dei due parametri è il medesimo deve invece tornare
 la loro somma moltiplicata per tre.
*/

const crazySum = function (n1, n2) {
  let somma = 0;
  if (n1 === n2) {
    somma = (n1 + n2) * 3;
  } else {
    somma = n1 + n2;
  }
  return somma;
};

console.log(crazySum(12, 12));

/* ESERCIZIO 3
 Scrivi una funzione di nome "crazyDiff" che calcola la differenza assoluta tra un numero fornito come parametro e 19.
 Deve inoltre tornare la differenza assoluta moltiplicata per tre qualora il numero fornito sia maggiore di 19.
*/

const crazyDiff = function (n1) {
  let differenza = 0;
  let n2 = 19;
  if (n1 > 19) {
    differenza = n1 - n2;
    differenza = differenza * 3;
  } else {
    differenza = n1 - n2;
  }
  return Math.abs(differenza);
};

console.log(crazyDiff(10));

/* ESERCIZIO 4
 Scrivi una funzione di nome "boundary" che accetta un numero intero n come parametro, e ritorna true se n è compreso tra 20 e 100 (incluso) oppure se n è uguale a 400.
*/

const boundary = function (n) {
  let vero = false;
  if ((n >= 20 && n <= 100) || n === 400) {
    vero = true;
  }
  return vero;
};

console.log(boundary(400));

/* ESERCIZIO 5
 Scrivi una funzione di nome "epify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "EPICODE" all'inizio della stringa fornita, ma se la stringa fornita comincia già con "EPICODE" allora deve
 ritornare la stringa originale senza alterarla.
*/

const epify = function (stringa) {
  newString = "EPICODE".concat(stringa);

  if (stringa.startsWith("EPICODE") === "EPICODE") {
    // controllo se la stringa inizia con "EPICODE"

    newString = stringa;
  }
  return newString;
};

console.log(epify("yeah"));

/* ESERCIZIO 6
 Scrivi una funzione di nome "check3and7" che accetta un numero positivo come parametro. La funzione deve controllare che il parametro sia un multiplo di 3 o di 7. (Suggerimento: usa l'operatore modulo)
*/

const check3and7 = function (n_positive) {
  let check = false;
  if (typeof n_positive !== "number" || n_positive < 0) {
    return "ERROR";
  } else {
    if (n_positive % 3 === 0 || n_positive % 7 === 0) {
      check = true;
    }
  }
  return check;
};

console.log(check3and7(14));

/* ESERCIZIO 7
 Scrivi una funzione di nome "reverseString", il cui scopo è invertire una stringa fornita come parametro (es. "EPICODE" --> "EDOCIPE")
*/

const reverseString = function (stringa) {
  let stringa_reverse = stringa;
  stringa_reverse = stringa.split("").reverse().join(""); // con split trasformo la stringa in un array contenente i singoli caratteri che la compongono, poi con reverse, cambio di posto ai caratteri. Infine con join, li unisco nuovamente in una parola sola
  return stringa_reverse;
};

console.log(reverseString("ROMA"));

/* ESERCIZIO 8
 Scrivi una funzione di nome "upperFirst", che riceve come parametro una stringa formata da diverse parole.
 La funzione deve rendere maiuscola la prima lettera di ogni parola contenuta nella stringa.
*/

const upperFirst = function (stringa) {
  const single_word = stringa.split(" "); // divido la stringa in parole
  let upperString = "";

  for (i = 0; i < single_word.length; i++) {
    const parola = single_word[i];
    let maiusc = parola[0].toUpperCase() + parola.slice(1); //prendo la prima lettera di ogni parola (pos 0) e la rendo maiuscola, poi aggiungo anche il resto della parola
    upperString += maiusc + " "; // prendo le parole e aggiungo gli spazi tra le parole
  }

  return upperString;
};

console.log(upperFirst("lettera maiuscola ad ogni parola"));

/* ESERCIZIO 9
 Scrivi una funzione di nome "cutString", che riceve come parametro una stringa. La funzione deve creare una nuova stringa senza il primo e l'ultimo carattere
 della stringa originale.
*/

const cutString = function (stringa) {
  let new_string = stringa.slice(1, -1); //tolgo il primo elemento e l'ultimo

  return new_string;
};

console.log(cutString("PESCE"));

/* ESERCIZIO 10
 Scrivi una funzione di nome "giveMeRandom", che accetta come parametro un numero n e ritorna un'array contenente n numeri casuali inclusi tra 0 e 10.
*/

const giveMeRandom = function (n) {
  const random10 = []; // creo l'array vuoto che conterrà n numeri random
  for (let i = 0; i < n; i++) {
    // scorro l'array
    const randomNumber = Math.floor(Math.random() * 11); // numeri random inclusi tra 0 e 10
    random10.push(randomNumber); // aggiungo all'array i numeri random
  }
  return random10;
};

console.log(giveMeRandom(5));
