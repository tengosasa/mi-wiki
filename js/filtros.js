// BUSCADOR EN VIVO
const input = document.getElementById('buscador-input');
const todasLasCards = document.querySelectorAll('.personaje-card');

input.addEventListener('input', () => {
    // Lo que escribe el usuario, en minúsculas
    const busqueda = input.value.toLowerCase();

    todasLasCards.forEach(card => {
        // El nombre del personaje, en minúsculas
        const nombre = card.dataset.nombre.toLowerCase();

        // Si el nombre incluye lo que se escribió → mostrar
        if (nombre.includes(busqueda)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});