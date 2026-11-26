// Array cu imaginile din folderul ../MEDIA
const images = [
    "/static/MEDIA/1.jpg",
    "/static/MEDIA/Photo.png",
    "/static/MEDIA/UVTLOGO.png",
    "/static/MEDIA/UVT2.jpg" // Exemplu de imagine
    // Adauga tu inca 2-3 imagini
];
// Obtinem elementul principal din DOM
const mainImage = document.getElementById("carousel-image");
// Verificam daca elementul exista
if (!mainImage)
    throw new Error("Nu a fost gasit");
let currentIndex = 0;
// Functie care schimba imaginea mare
function showNextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    mainImage.src = images[currentIndex];
}
// Slider automat la 3 secunde
setInterval(showNextImage, 3000);
export {};
