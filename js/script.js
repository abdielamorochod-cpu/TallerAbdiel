// Selección de elementos del DOM
const iframe = document.getElementById('main-frame');
const btnPerfil = document.querySelector('#btn-perfil');
const btnJuego = document.querySelector('#btn-juego');

// Manejadores de eventos con Arrow Functions
btnPerfil.addEventListener('click', () => {
    iframe.src = 'perfil.html';
});

btnJuego.addEventListener('click', () => {
    iframe.src = 'juego.html';
});