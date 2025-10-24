let notes = [
  [85, 72, 90, 85], // Étudiant 1
  [60, 68, 75, 80], // Étudiant 2
  [95, 88, 90, 91], // Étudiant 3
  [45, 52, 60, 65], // Étudiant 4
];
console.log("Résultat des étudiants")
console.log("Étudiant 1: " + notes[0])
console.log("Étudiant 2: " +notes[1])
console.log("Étudiant 3: " +notes[2])
console.log("Étudiant 4: " +notes[3])

let nomsCours = [
  "Outils informatiques",
  "Fonctionnement de l'ordinateur",
  "Design Web",
  "Programmation 1"
];

let MoyenneEtudiant = [];

MoyenneEtudiant[0] = (notes[0][0] + notes[0][1] + notes[0][2] + notes[0][3]) / 4;
MoyenneEtudiant[1] = (notes[1][0] + notes[1][1] + notes[1][2] + notes[1][3]) / 4;
MoyenneEtudiant[2] = (notes[2][0] + notes[2][1] + notes[2][2] + notes[2][3]) / 4;
MoyenneEtudiant[3] = (notes[3][0] + notes[3][1] + notes[3][2] + notes[3][3]) / 4;

console.log(MoyenneEtudiant)

let reussite = [];
let echec = [];

for (let i = 0; i < MoyenneEtudiant.length; i++) {

  if (MoyenneEtudiant[i] >= 60) {
    reussite.push(i + 1);
    } else {
      echec.push(i + 1);
  }
}

console.log("Étudiants ayant réussi : " + reussite.join(', '));
console.log("Étudiants en situation d'échec : " + echec.join(', '));

let moyenneCours = [];
let nbEtudiants = notes.length;
let nbCours = nomsCours.length;

for (let j = 0; j < nbCours; j++) {
  
  let totalPourUnCours = 0;
  
  for (let i = 0; i < nbEtudiants; i++) {
    totalPourUnCours += notes[i][j];
  }
  
  moyenneCours.push(totalPourUnCours / nbEtudiants);
}

for (let i = 0; i < nomsCours.length; i++) {
  console.log(nomsCours[i] + " : " + Math.round(moyenneCours[i]) + "%");
}