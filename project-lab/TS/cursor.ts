export {};
// Creeaza un element div care va fi cursorul personalizat
const cursor = document.createElement("div");
// Seteaza un ID pentru acest element ca sa putem aplica stiluri CSS usor
cursor.id = "cursor";
let hue = 0;
// Adauga elementul creat in corpul documentului, astfel incat sa fie vizibil pe
document.body.appendChild(cursor);
// Este nevoie sa initializezi variabila pentru nuanta culorii la 0
// Asculta evenimentul de miscare a mouse-ului pe intreaga pagina
document.addEventListener("mousemove", (e: MouseEvent) => {
cursor.style.left = `${e.clientX}px`; // coordonata X
cursor.style.top = `${e.clientY}px`; // coordonata Y
});
// Functie care schimba culoarea cursorului ciclic pentru efect curcubeu
function animateColor() {
 hue = (hue+1) % 360
cursor.style.backgroundColor = `hsl(${hue}, 100%, 50%)`;
// Adauga un efect de glow (umbra) la cursor cu aceeasi culoare
cursor.style.boxShadow = `0 0 15px hsl(${hue}, 100%, 50%)`;
// Reapeleaza functia la urmatorul frame pentru animatie continua

requestAnimationFrame(animateColor);
}
animateColor();
// Este nevoie sa pornesti animatia de schimbare a culorii