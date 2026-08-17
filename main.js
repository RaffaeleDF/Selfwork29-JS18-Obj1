/* Crea un oggetto persona con le seguenti caratteristiche:
nome
cognome
eta'
un metodo che permetta di presentarti

Output: "Ciao, sono nome cognome ed ho età anni"*/

let persona = {
  'nome': "Raffaele",
  'cognome': "Delle Fave",
  'eta': 26,

  'presentati': function () {
    console.log(`Mi chiamo ${this.nome} ${this.cognome} e ho ${this.eta} anni`);
    
  }
}

persona.presentati();