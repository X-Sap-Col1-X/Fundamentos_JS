async function obtenerContenido() {
    console.log("Iniciando la obtencion de contenido...");

    let datosGasolina = null;
    try {
        const res = await fetch("https://api.datos.gob.mx/v1/precio.gasolina.publico");
        if (!res.ok) throw new Error(`HTTP: ${res.status}`);
        datosGasolina = await res.json();
    } catch (error) {
        console.warn("Gasolina no disponible: ", error.message);
    }

    console.log("Codigo Intermedio");

    let datosDollar = null;
    try{
        const res = await fetch("https://open.er-api.com/v6/latest/USD")
        if (!res.ok) throw new Error(`HTTP: ${res.status}`);
        datosDollar = await res.json();
    } catch (error) {
        console.warn("Dolar no disponible: ", error.message);
    }

    console.log("Codigo Final");
    console.log("Datos de Gasolina: ", datosGasolina);
    console.log("Datos del Dolar: ", datosDollar);
    }

obtenerContenido();
console.log("Codigo Final del Script");