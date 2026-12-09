// Promesas
// Una Promesa puede tener 3 estados:
// Pendiente: La operacion aun no se ha completado
// Cumplida: La operacion se completo con exito
// Rechazada: La operacion fallo

// Crear una nueva promesa
let miPromesa = new Promise(function(resolve, reject) {
    setTimeout(function() {
        let error = false; // Simula si hubo un error o no
        if (!error) {
            resolve("!La operacion fue exitosa!"); // La promesa se cumple
        } else {
            reject("Hubo un error en la operacion"); // La promesa se rechaza
        }
    }, 3000); // Simula un retraso de 3 segundos antes de resolver o rechazar la promesa
})

// Uso de la promesa con "then y "catch"
miPromesa
    .then(function(mensaje) {
        console.log(mensaje);
    })
    .catch(function(error) {
        console.log.error(error);
    });