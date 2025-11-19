// loader.js
const loader = document.getElementById('loader');

// Función para mostrar loader y luego navegar
function showLoaderAndNavigate(url) {
    loader.classList.add('active'); // mostrar loader
    setTimeout(() => {
        window.location.href = url;
    }, 1500); // tiempo de carga 1.5 segundos
}

// Manejar enlaces <a>
document.querySelectorAll('a').forEach(link => {
    const href = link.getAttribute('href');
    if(href && !href.startsWith('#')) { // evitar enlaces internos
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showLoaderAndNavigate(href);
        });
    }
});

// Manejar botones con data-target
document.querySelectorAll('.navigate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-target');
        if(target) showLoaderAndNavigate(target);
    });
});

// Al cargar la página, ocultar loader
window.addEventListener('load', () => {
    loader.classList.remove('active');
});
