// Funcion "avanzarFila" que simula el avance de una fila de espera
function avanzarFila(callback){

    // "setTimeout" simula un retraso de 3 segundos antes de ejecutar la funcion de callback
    setTimeout(function(){
        console.log("Tu turno ha llegado"); // Imprime el mensaje al usuario
        callback(); // Se ejecuta la funcion de callback proporcionada despues del retraso
    }, 3000) // Tiempo de espera 3 segundos (3000 milisegundos)
}

// Funcion  "LLamada"

function LLamada(){
    console.log("Toma tu turno");
}

console.log("Reclama tu pedido");

avanzarFila(LLamada); // LLamada a la funcion "avanzarFila" pasando "Llamada" como Callback

console.log("Compraste un cafe"); // Imprime un mensaje indicando que se ha comprado un cafe