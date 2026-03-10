/* ESERCIZIO 1
 Scrivi un algoritmo per trovare il più grande tra due numeri interi.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const n1 = 50
const n2 = 45

if (n1 > n2) {
  // abbiamo capito che n1 è più grande!
  console.log('n1 è il più grande')
  // alternativa
  // alert('n1 è il più grande!')
} else {
  console.log('n2 è il più grande')
}

/* ESERCIZIO 2
  Scrivi un algoritmo che mostri "not equal" in console se un numero intero fornito è diverso da 5.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

// const x = 4 // qui si mostrerebbe
const x = 5 // qui NON si mostrerebbe

if (x !== 5) {
  console.log('not equal')
}

/* ESERCIZIO 3
  Scrivi un algoritmo che mostri "divisibile per 5" in console se un numero fornito è perfettamente divisibile per 5 (suggerimento: usa l'operatore modulo)
*/

/* SCRIVI QUI LA TUA RISPOSTA */

// const xx = 35
const xx = 36

if (xx % 5 === 0) {
  // se il resto della divisione è 0, il numero xx è perfettamente divisibile per 5
  console.log('divisibile per 5')
}

/* ESERCIZIO 4
  Scrivi un algoritmo per verificare che, dati due numeri interi, il valore di uno di essi sia 8 oppure se la loro addizione/sottrazione sia uguale a 8.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const nn1 = 4
const nn2 = 9

if (
  nn1 === 8 ||
  nn2 === 8 ||
  nn1 + nn2 === 8 ||
  nn1 - nn2 === 8 ||
  nn2 - nn1 === 8
) {
  console.log('VERIFICATO!')
} else {
  console.log('NON VERIFICATO!')
}

/* ESERCIZIO 5
  Stai lavorando su un sito di e-commerce. Stai salvando il saldo totale del carrello dell'utente in una variabile "totalShoppingCart".
  C'è una promozione in corso: se il totale del carrello supera 50, l'utente ha diritto alla spedizione gratuita (altrimenti la spedizione ha un costo fisso pari a 10).
  Crea un algoritmo che determini l'ammontare totale che deve essere addebitato all'utente per il checkout.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const totalShoppingCart = 100
const shippingCost = 10

let total = 0

if (totalShoppingCart >= 50) {
  // se l'utente aveva speso abbastanza
  total = totalShoppingCart
} else {
  // se l'utente non aveva raggiunto 50 nel carrello
  total = totalShoppingCart + shippingCost
}

console.log("L'utente deve pagare un totale di ", total)

/* ESERCIZIO 6
  Stai lavorando su un sito di e-commerce. Oggi è il Black Friday e viene applicato il 20% su ogni prodotto.
  Modifica la risposta precedente includendo questa nuova promozione nell'algoritmo, determinando come prima se le spedizioni sono gratuite oppure no e e calcolando il totale.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const totalShoppingCart2 = 50
const shippingCost2 = 10

const discount = 0.2

let total2 = 0

if (totalShoppingCart2 * 0.8 >= 50) {
  // se l'utente aveva speso abbastanza
  total2 = totalShoppingCart2
} else {
  // se l'utente non aveva raggiunto 50 nel carrello
  total2 = totalShoppingCart2 + shippingCost2
}

console.log("L'utente deve pagare un totale di ", total)

/* ESERCIZIO 7
  Crea tre variabili, e assegna un valore numerico a ciascuna di esse.
  Utilizzando un blocco condizionale, crea un algoritmo per ordinarle secondo il loro valore, dal più alto al più basso.
  Alla fine mostra il risultato in console.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const z1 = 60
const z2 = 20
const z3 = 47

if (z1 > z2) {
  if (z1 > z3) {
    // intanto abbiamo capito che z1 è il più grande dei 3
    if (z2 > z3) {
      // z1 > z2 > z3
      console.log('z1 > z2 > z3')
    } else {
      // z1 > z3 > z2
      console.log('z1 > z3 > z2')
    }
  } else {
    // z3 è più grande di z1 che era più grande di z2
    console.log('z3 > z1 > z2')
  }
} else {
  // z2 > z1
}

/* ESERCIZIO 8
  Crea un algoritmo per verificare che un valore fornito sia un numero oppure no (suggerimento: cerca su un motore di ricerca "typeof").
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const zz = 40

if (typeof zz === 'number') {
  console.log('VERIFICATO CHE zz È UN NUMERO')
} else {
  console.log('VERIFICATO CHE zz NON È UN NUMERO')
}

/* ESERCIZIO 9
  Crea un algoritmo per controllare se un numero fornito sia pari o dispari (suggerimento: cerca l'operatore modulo su un motore di ricerca)
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const num = 77

if (num % 2 === 0) {
  console.log('numero pari')
} else {
  console.log('numero dispari')
}

/* ESERCIZIO 10
  Modifica la logica del seguente algoritmo in modo che mostri in console il messaggio corretto in ogni circostanza.
  */
let val = 20
if (val < 5) {
  console.log('Meno di 5')
} else if (val < 10) {
  console.log('Meno di 10')
} else {
  console.log('Uguale a 10 o maggiore')
}

/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 11
  Fornito il seguente oggetto, scrivi del codice per aggiungere una proprietà "city", il cui valore sarà "Toronto".
*/

const me = {
  name: 'John',
  lastName: 'Doe',
  skills: ['javascript', 'html', 'css'],
}

/* SCRIVI QUI LA TUA RISPOSTA */

me.city = 'Toronto'

/* ESERCIZIO 12
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere la proprietà "lastName".
*/

me.lastName = undefined
me.lastName = null
delete me.lastName // il top
console.log(me.lastName) // undefined

/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 13
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere l'ultimo elemento della proprietà "skills".
*/

/* SCRIVI QUI LA TUA RISPOSTA */
me.skills.pop()

// delete me.skills[me.skills.length - 1]

/* ESERCIZIO 14
  Scrivi del codice per creare un array inizialmente vuoto. Riempilo successivamente con i numeri da 1 a 10.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const arr = []
arr.push(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)

/* ESERCIZIO 15
  Scrivi del codice per sostituire l'ultimo elemento dell'array, ovvero il valore 10, con il valore 100.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
arr[arr.length - 1] = 100
