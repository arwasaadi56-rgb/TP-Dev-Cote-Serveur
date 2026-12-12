let notes = [8, 12, 15, 9, 7, 18];
let notesaugmentees = notes.map(note => note + 2);
console.log(notesaugmentees);
let notesfaibles = notes.filter(note => note < 10);
console.log(notesfaibles);
let somme = notes.reduce((acc, note) => acc + note, 0);
console.log("somme =", somme);