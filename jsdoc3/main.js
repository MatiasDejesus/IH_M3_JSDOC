// prueba documentar.

/** 
 * @tutorial cliente
*/

//@ts-check

/**
 * información general del documento
 * @author Matias
 * @version 1.0
 * @since 16 septiembre 2025 (fecha o versión)
 */



/**
 * @typedef {object} cliente
 * @property {string} nombre - nombre
 * @property {string} apellido - apellido
 * @property {number} edad - edad
 * @property {boolean} esSocio - Si es socio de la tienda o no
 */

/**@type {cliente}*/
const cliente1 = {
    nombre: "Matias",
    apellido: "Dejesus",
    edad: 30,
    esSocio: false
}


/**
 * funcion que retorna los datos del cliente
 * @returns {object} - devuelve datos del cliente
 */
function obtenerCliente() {
    return cliente1;
}


/**
 * Llamado a la función para mostrar datos de cliente
 */
const datosCliente = obtenerCliente();
console.log(datosCliente);


/**
 * Funcion para comprobar si el cliente es socio o no.
 * 
 * @returns {void} Esta función no retorna valor, solo muestra por consola si el cliente es socio o no de la tienda.
 * 
 */
function comprobarSocio() {
  if (cliente1.esSocio == true){
    console.log("es socio")
  } else {
    console.log("No es socio")
  }
}
let comprobacion = console.log(comprobarSocio())