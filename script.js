function validar(...valores) {
    return valores.some(v => v === "" || isNaN(v));
}

// 1. Velocidad
function calcularVelocidad() {
    const d = document.getElementById("distancia").value;
    const t = document.getElementById("tiempo").value;

    if (validar(d, t) || t == 0) return alert("Valores inválidos");

    document.getElementById("resVelocidad").innerText =
        "Velocidad = " + (d / t).toFixed(2) + " m/s";
}

// 2. Aceleración
function calcularAceleracion() {
    const vf = document.getElementById("vf").value;
    const vi = document.getElementById("vi").value;
    const t = document.getElementById("tA").value;

    if (validar(vf, vi, t) || t == 0) return alert("Valores inválidos");

    document.getElementById("resAceleracion").innerText =
        "Aceleración = " + ((vf - vi) / t).toFixed(2) + " m/s²";
}

// 3. Fuerza
function calcularFuerza() {
    const m = document.getElementById("masa").value;
    const a = document.getElementById("ac").value;

    if (validar(m, a)) return alert("Valores inválidos");

    document.getElementById("resFuerza").innerText =
        "Fuerza = " + (m * a).toFixed(2) + " N";
}

// 4. Presión
function calcularPresion() {
    const f = document.getElementById("fPres").value;
    const a = document.getElementById("aPres").value;

    if (validar(f, a) || a == 0) return alert("Valores inválidos");

    document.getElementById("resPresion").innerText =
        "Presión = " + (f / a).toFixed(2) + " Pa";
}

// 5. Trabajo
function calcularTrabajo() {
    const f = document.getElementById("fTrabajo").value;
    const d = document.getElementById("dTrabajo").value;

    if (validar(f, d)) return alert("Valores inválidos");

    document.getElementById("resTrabajo").innerText =
        "Trabajo = " + (f * d).toFixed(2) + " J";
}

// 6. Potencia
function calcularPotencia() {
    const w = document.getElementById("trabajoP").value;
    const t = document.getElementById("tiempoP").value;

    if (validar(w, t) || t == 0) return alert("Valores inválidos");

    document.getElementById("resPotencia").innerText =
        "Potencia = " + (w / t).toFixed(2) + " W";
}

// 7. Densidad
function calcularDensidad() {
    const m = document.getElementById("masaD").value;
    const v = document.getElementById("volD").value;

    if (validar(m, v) || v == 0) return alert("Valores inválidos");

    document.getElementById("resDensidad").innerText =
        "Densidad = " + (m / v).toFixed(2) + " kg/m³";
}

// 8. Energía Potencial
function calcularEP() {
    const m = document.getElementById("mEP").value;
    const h = document.getElementById("hEP").value;

    if (validar(m, h)) return alert("Valores inválidos");

    document.getElementById("resEP").innerText =
        "Energía Potencial = " + (m * 9.8 * h).toFixed(2) + " J";
}

// 9. Energía Cinética
function calcularEC() {
    const m = document.getElementById("mEC").value;
    const v = document.getElementById("vEC").value;

    if (validar(m, v)) return alert("Valores inválidos");

    document.getElementById("resEC").innerText =
        "Energía Cinética = " + (0.5 * m * v * v).toFixed(2) + " J";
}

// 10. Momento Lineal
function calcularMomento() {
    const m = document.getElementById("mMom").value;
    const v = document.getElementById("vMom").value;

    if (validar(m, v)) return alert("Valores inválidos");

    document.getElementById("resMomento").innerText =
        "Momento Lineal = " + (m * v).toFixed(2) + " kg·m/s";
}