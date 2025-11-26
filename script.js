let currentSlide = 1;
const totalSlides = 7;

// --- NAVEGACIÓN ---
function updateSlide() {
    // Quitar activo
    document.querySelector('.slide.active').classList.remove('active');
    // Poner nuevo activo
    document.getElementById(`s${currentSlide}`).classList.add('active');
    // Barra de progreso
    const percent = (currentSlide / totalSlides) * 100;
    document.getElementById('progress').style.width = `${percent}%`;
    
    // Si estamos en la slide 4, generar la tabla
    if(currentSlide === 4) renderTable();
}

function nextSlide() {
    if(currentSlide < totalSlides) {
        currentSlide++;
        updateSlide();
    }
}

function prevSlide() {
    if(currentSlide > 1) {
        currentSlide--;
        updateSlide();
    }
}

// Teclado
document.addEventListener('keydown', (e) => {
    if(e.key === "ArrowRight") nextSlide();
    if(e.key === "ArrowLeft") prevSlide();
});


// --- LÓGICA DE CALCULO VISUAL. ---
function calculate(type) {
    const resEl = document.getElementById(`res-${type}`);
    // Simular un pequeño retraso de "pensando" suave
    resEl.classList.remove('hidden');
    resEl.style.opacity = '0';
    setTimeout(() => {
        resEl.style.opacity = '1';
    }, 100);
}


// --- MOTOR DE LA TABLA DE AMORTIZACION. (CON AJUSTE DE DECIMALES) ---
function renderTable() {
    const tbody = document.getElementById('table-body');
    if(tbody.children.length > 0) return; // Evitar repetición

    let saldo = 40000000;
    const cuotaBase = 3782250;
    const tasa = 0.02; // 2%
    
    // Formateador de moneda colombiana
    const fmt = (num) => {
        return "$ " + num.toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    };

    for(let mes = 1; mes <= 12; mes++) {
        const interes = Math.round(saldo * tasa);
        let abono = cuotaBase - interes;
        let cuotaReal = cuotaBase;
        let saldoFinal;

        if (mes === 12) {
            // --- AQUI ESTA LA LOGICA DEL AJUSTE ---
            // En el mes 12, el saldo final TIENE que ser 0.
            // Por lo tanto, el abono a capital debe ser igual al saldo pendiente.
            abono = saldo;
            
            // La cuota final será: El saldo que debíamos + los intereses de este mes.
            cuotaReal = saldo + interes; 
            
            // Esto corrige automáticamente cualquier diferencia de decimales de los meses anteriores.
            saldoFinal = 0;
        } else {
            saldoFinal = saldo - abono;
        }

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${mes}</td>
            <td>${fmt(saldo)}</td>
            <td>${fmt(interes)}</td>
            <td>${fmt(cuotaReal)} ${mes === 12 ? '<i class="fa-solid fa-asterisk" style="font-size:0.6rem; vertical-align: super; color: #0071e3"></i>' : ''}</td>
            <td>${fmt(abono)}</td>
            <td>${fmt(saldoFinal)}</td>
        `;
        
        // Animación de entrada escalonada
        row.style.opacity = '0';
        row.style.animation = `fadeInUp 0.3s forwards ${mes * 0.05}s`;
        
        tbody.appendChild(row);
        
        // Actualizar el saldo para la siguiente iteración.
        saldo = saldoFinal;
    }
}