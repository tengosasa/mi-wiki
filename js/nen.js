// ═══════════════════════════════════════
// NEN.JS — Interactividad del hexágono
// ═══════════════════════════════════════

const tiposDatos = {
    potenciador: {
        nombre: 'Potenciador',
        kanji: '強化系',
        color: '#ff4444',
        desc: 'Fuerza bruta. El tipo más eficiente en combate directo.'
    },
    emisor: {
        nombre: 'Emisor',
        kanji: '放出系',
        color: '#4a9eff',
        desc: 'Proyecta el aura lejos del cuerpo. Ataques de largo alcance.'
    },
    transmutador: {
        nombre: 'Transmutador',
        kanji: '変化系',
        color: '#b388ff',
        desc: 'Modifica las propiedades del aura. Electricidad, calor, más.'
    },
    manipulador: {
        nombre: 'Manipulador',
        kanji: '操作系',
        color: '#ffd700',
        desc: 'Impone su voluntad. Un movimiento puede decidir la pelea.'
    },
    materializador: {
        nombre: 'Materializador',
        kanji: '具現化系',
        color: '#4aff9e',
        desc: 'Crea objetos físicos reales. Sus reglas amplifican el poder.'
    },
    especialista: {
        nombre: 'Especialista',
        kanji: '特質系',
        color: '#ff9944',
        desc: 'La categoría más rara. Poderes fuera del sistema estándar.'
    }
};

const panel    = document.getElementById('hex-panel');
const hpcInfo  = document.getElementById('hpc-info');
const hpcDef   = panel.querySelector('.hpc-default');
const hpcNom   = document.getElementById('hpc-nombre');
const hpcKan   = document.getElementById('hpc-kanji');
const hpcDesc  = document.getElementById('hpc-desc');

document.querySelectorAll('.hex-nodo').forEach(nodo => {
    const tipo = nodo.dataset.tipo;
    const datos = tiposDatos[tipo];

    nodo.addEventListener('mouseenter', () => {
        // Panel central
        hpcDef.style.display = 'none';
        hpcInfo.style.display = 'flex';
        hpcNom.textContent = datos.nombre;
        hpcNom.style.color = datos.color;
        hpcKan.textContent = datos.kanji;
        hpcKan.style.color = datos.color;
        hpcDesc.textContent = datos.desc;
        panel.style.borderColor = datos.color;
        panel.style.boxShadow = `0 0 20px ${datos.color}22`;
    });

    nodo.addEventListener('mouseleave', () => {
        hpcDef.style.display = 'flex';
        hpcInfo.style.display = 'none';
        panel.style.borderColor = '#2a2a3a';
        panel.style.boxShadow = 'none';
    });
});

// ── Animación de barras de afinidad al hacer scroll ──
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const fills = entry.target.querySelectorAll('.af-fill');
        fills.forEach(fill => {
            const targetW = fill.style.width;
            fill.style.width = '0%';
            requestAnimationFrame(() => {
                setTimeout(() => { fill.style.width = targetW; }, 80);
            });
        });
        observer.unobserve(entry.target);
    });
}, { threshold: 0.2 });

document.querySelectorAll('.af-card').forEach(c => observer.observe(c));