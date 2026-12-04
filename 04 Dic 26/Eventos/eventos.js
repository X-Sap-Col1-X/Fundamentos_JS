/* Eventos
Los eventos mas comunes son: click, mouseover, mouseout, keydown, keyup, change, submit, load, unload, focus, blur, etc.

Los eventos son acciones que ocurren en el navegador, como hacer clic en un boton, mover el mouse sobre un elemento, presionar una tecla, cambiar el valor de un campo de formulario,
*/

// Agregar un evento escuchar al presionar el boton con id boton1

let boton = document.getElementById("boton1");
boton.addEventListener("click", function() {
    alert("Haz hecho clic en el boton!");
}) ;

let botonAzul = document.getElementById("boton2");
function mostrarMensaje () {
    alert("Haz presionado el boton Azul!");
}
botonAzul.addEventListener("click", mostrarMensaje);

// Agregar un evento escuchar al pasar el mouse sobre el titulo

let pasarEncima = document.getElementById("titulo");
function mostrarEncima () {
    alert("Haz pasado el mouse sobre el titulo!");
}
pasarEncima.addEventListener("mouseover", mostrarEncima);