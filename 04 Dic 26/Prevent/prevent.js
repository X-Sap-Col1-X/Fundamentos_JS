/*
Target Prevent Default

event.Target
event.currentTarget
event.preventDefault()
*/

let boton = document.getElementById("boton1");
function mostrarMensaje(event) {
    alert(event.target);
    // event.target: Es el elemento que disparo el evento, en este caso el boton.
}
boton.addEventListener("click", mostrarMensaje)
// El mensaje de alerta mostrara el elemento que disparo el evento, en este caso el boton.
// El mensaje mostrara algo como: [object HTMLButtonElement].

let div = document.getElementById("divBtn2");
function readMessage(e) { // Recibe el evento como parametro
    alert(e.currentTarget); // Utiliza el parametro del evento para aceder a currentTarget
    // event.currenTarget: Es el elemento al que se le asigno el evento, en este caso el div
}
div.addEventListener("click", readMessage)
// El mensaje de alerta mostrara el elemento al que se le asigno el evento, en este caso el div
// El mensaje mostrara algo como: [object HTMLDivElement]

let enlace = document.getElementById("link");
function blockLink(event) {
    event.preventDefault();
    // Evita que se ejecuta la accion predeterminada del enlace, que es redirigir a Google.
    alert("El enlace ha sido bloqueado. No se redirigira a Google");
}
enlace.addEventListener("click", blockLink);
// Al dar click al enlace, se mostrara un mensaje de alerta indicando que el enlace ha sido bloqueado y no se redirigira a Google.