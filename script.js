function actualizarTodo() {
    const ahora = new Date();

    let horas = ahora.getHours();
    const minutos = String(ahora.getMinutes()).padStart(2, '0');
    const segundos = String(ahora.getSeconds()).padStart(2, '0');
    const ampm = horas >= 12 ? 'PM' : 'AM';
    
    horas = horas % 12 || 12;
    document.getElementById('reloj-digital').textContent = `${horas}:${minutos}:${segundos} ${ampm}`;

    const opcionesFecha = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const fechaTexto = ahora.toLocaleDateString('es-ES', opcionesFecha);
    document.getElementById('fecha-detallada').textContent = fechaTexto;

    const s = ahora.getSeconds();
    const m = ahora.getMinutes();
    const h = ahora.getHours();

    const gSeg = (s / 60) * 360;
    const gMin = (m / 60) * 360 + (s / 60) * 6;
    const gHor = (h / 12) * 360 + (m / 60) * 30;

    document.getElementById('aguja-segundo').style.transform = `translateX(-50%) rotate(${gSeg}deg)`;
    document.getElementById('aguja-minuto').style.transform = `translateX(-50%) rotate(${gMin}deg)`;
    document.getElementById('aguja-hora').style.transform = `translateX(-50%) rotate(${gHor}deg)`;
}

const botonModo = document.getElementById('boton-oscuro');
botonModo.addEventListener('click', () => {
    document.body.classList.toggle('modo-oscuro');
    
    if (document.body.classList.contains('modo-oscuro')) {
        botonModo.textContent = " Modo Oscuro";
    } else {
        botonModo.textContent = " Modo Claro";
    }
});

setInterval(actualizarTodo, 1000);
actualizarTodo();