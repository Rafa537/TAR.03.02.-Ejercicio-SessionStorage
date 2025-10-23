/*
// Guardar datos en sessionStorage
sessionStorage.setItem("usuario", "María");
sessionStorage.setItem("rol", "administradora");

// Recuperar datos
const usuario = sessionStorage.getItem("usuario");
const rol = sessionStorage.getItem("rol");

console.log(`Usuario actual: ${usuario} (${rol})`);

// Eliminar una clave
sessionStorage.removeItem("rol");

// Comprobar cuántos elementos quedan
console.log("Elementos guardados:", sessionStorage.length);

// Borrar todo el almacenamiento
sessionStorage.clear();


// Crear un objeto con datos de sesión
const sesion = {
    usuario: "Carlos",
    inicio: new Date().toLocaleTimeString(),
    permisos: ["leer", "escribir"]
};

// Convertirlo a texto JSON y guardarlo
sessionStorage.setItem("sesion", JSON.stringify(sesion));

// Recuperarlo y convertirlo de nuevo a objeto
const sesionGuardada = JSON.parse(sessionStorage.getItem("sesion"));

console.log("Sesión activa:", sesionGuardada.usuario);
console.log("Permisos:", sesionGuardada.permisos.join(", "));
*/

/*********************************************************************************************************
 * 
 *  EJERCICIO PARA PRACTICAR 
 *  1. Crea un formulario con un campo para el nombre del usuario.2
 *  2. Cuando el usuario escriba su nombre y pulse un botón, guarda el nombre en sessionStorage.
 *  3. Al recargar la página, muestra un mensaje tipo:
 *      Bienvenido de nuevo, [nombre]", si el dato existe en sessionStorage.
 *  4. Añade un botón “Cerrar sesión” que elimine los datos de sessionStorage.
 *  
 *  (Este ejercicio no requiere todavía manipular el DOM a fondo; puedes hacerlo con prompt() y alert()
 * 
 *********************************************************************************************************/

function formulario()
{
    let nombre = prompt("Introduce el nombre: ");
    sessionStorage.setItem("usuario.2", nombre);
    if (nombre)
    {
        alert("Bienvenido de nuevo, " + nombre);
    }
    let opcion = prompt("¿Quieres cerrar sesión? S/N");
    if (opcion.toUpperCase() === "S")
    {
        sessionStorage.removeItem("usuario.2");
        alert("Sesión cerrada");
    }
    else
    {
        alert("Sesión mantenida");
    }

    return nombre;
}

console.log(formulario());
