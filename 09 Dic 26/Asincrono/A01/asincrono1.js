// Ejemplo de Sincronia
console.log("Inicio del codgio Sincronico");

for (let f = 0; f < 5; f++) {
    console.log(f);
}
console.log("Fin del codigo sincronico");

// Ejemplo de Asincronia
console.log("Inicio del codgio Asincronico");

setTimeout(function() {
for (let f = 0; f < 10; f++) {
    console.log(f);
    }
}, 3000);
console.log("Fin del codigo Asincronico")