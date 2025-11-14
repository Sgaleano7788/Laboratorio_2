/* ---------------------------------------------------------------------
   AL CARGAR LA PÁGINA
   - Coloca automáticamente la URL actual en el campo de entrada.
   - AJAX punto #1.
------------------------------------------------------------------------ */
window.onload = function () {
    document.getElementById("urlInput").value = window.location.href;
};



/* ===========================================================
   EJERCICIOS JAVASCRIPT
=========================================================== */

/* -----------------------------------------------------------
   1. Función para detectar si una cadena es un palíndromo
      - Se eliminan espacios y símbolos
      - Se compara con su versión invertida
----------------------------------------------------------- */
function esPalindromo(cadena) {
    const limpia = cadena.toLowerCase().replace(/[\W_]/g, "");
    const invertida = limpia.split("").reverse().join("");
    return limpia === invertida;
}

function btnPalindromo() {
    const texto = document.getElementById("palindromoInput").value;
    const resultado = esPalindromo(texto)
        ? "Es un palíndromo"
        : "NO es un palíndromo";
    document.getElementById("palindromoResultado").textContent = resultado;
}



/* -----------------------------------------------------------
   2. Determinar cuál de dos números es mayor
----------------------------------------------------------- */
function numeroMayor(num1, num2) {
    if (num1 > num2) return `${num1} es mayor que ${num2}`;
    if (num2 > num1) return `${num2} es mayor que ${num1}`;
    return "Ambos números son iguales";
}

function btnMayor() {
    const a = parseFloat(document.getElementById("num1").value);
    const b = parseFloat(document.getElementById("num2").value);
    document.getElementById("mayorResultado").textContent = numeroMayor(a, b);
}



/* -----------------------------------------------------------
   3. Mostrar vocales presentes en una frase
----------------------------------------------------------- */
function vocalesEnFrase(frase) {
    const vocales = frase.match(/[aeiouáéíóú]/gi);
    return vocales ? vocales.join(", ") : "No hay vocales";
}

function btnVocales() {
    const frase = document.getElementById("vocalesInput").value;
    document.getElementById("vocalesResultado").textContent = vocalesEnFrase(frase);
}



/* -----------------------------------------------------------
   4. Contar cuántas veces aparece cada vocal
----------------------------------------------------------- */
function contarVocales(frase) {
    const conteo = { a:0, e:0, i:0, o:0, u:0 };

    for (let letra of frase.toLowerCase()) {
        if (conteo.hasOwnProperty(letra)) {
            conteo[letra]++;
        }
    }

    return conteo;
}

function btnContar() {
    const frase = document.getElementById("contarInput").value;
    const resultado = contarVocales(frase);

    document.getElementById("contarResultado").textContent =
        `a: ${resultado.a}, e: ${resultado.e}, i: ${resultado.i}, o: ${resultado.o}, u: ${resultado.u}`;
}



/* ===========================================================
   SECCIÓN AJAX
=========================================================== */

/* ---------------------------------------------------------------------
   mostrarContenidos()
   ----------------------------------------------------------------------
   PROCESO QUE REALIZA:

   ✔ Crea la petición XMLHttpRequest
   ✔ Muestra el estado de la petición (punto #3)
   ✔ Descarga el contenido de la URL (punto #2)
   ✔ Muestra el contenido recibido
   ✔ Muestra todas las cabeceras HTTP (punto #4)
   ✔ Muestra el código de estado (punto #5)
------------------------------------------------------------------------ */
function mostrarContenidos() {

    // Se obtiene la URL ingresada por el usuario
    const url = document.getElementById("urlInput").value;

    // Se crea el objeto XMLHttpRequest
    const xhr = new XMLHttpRequest();

    // Zonas donde se mostrará la información
    const zonaContenido  = document.getElementById("zonaContenido");
    const zonaEstados    = document.getElementById("zonaEstados");
    const zonaCabeceras  = document.getElementById("zonaCabeceras");
    const zonaCodigo     = document.getElementById("zonaCodigo");



    /* ------------------------------------------------------
       onreadystatechange
       ------------------------------------------------------
       Se ejecuta cada vez que cambia el estado de la petición

       readyState:
       0 → No iniciada
       1 → Cargando
       2 → Petición recibida
       3 → Procesando
       4 → Finalizada
    ------------------------------------------------------ */
    xhr.onreadystatechange = function () {

        const estadosTexto = [
            "0 - No iniciada",
            "1 - Cargando...",
            "2 - Petición recibida",
            "3 - Procesando petición...",
            "4 - Completada"
        ];

        // Mostrar el estado actual
        zonaEstados.value = estadosTexto[xhr.readyState];

        // Si la petición terminó (estado 4), mostramos todos los datos
        if (xhr.readyState === 4) {

            // Mostrar el contenido recibido del servidor
            zonaContenido.value = xhr.responseText;

            // Mostrar código de estado (200, 404, 500…)
            zonaCodigo.value = `${xhr.status} - ${xhr.statusText}`;

            // Mostrar todas las cabeceras HTTP enviadas por el servidor
            zonaCabeceras.value = xhr.getAllResponseHeaders();
        }
    };

    // Abrir y enviar una petición GET
    xhr.open("GET", url, true);
    xhr.send();
}
