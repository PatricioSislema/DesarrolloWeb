// Función para calcular el doble de un número
function calcularDoble() {
      const numeroIngresado = document.getElementById("numero").value;
      const mensajeDiv = document.getElementById("mensaje");
      const resultadoDiv = document.getElementById("resultado");
      
      // Validación si el input queda vacío
      if (numeroIngresado === "") {
        mensajeDiv.textContent = "Por favor, ingrese un número.";
        mensajeDiv.className = "text-danger mt-2";
        resultadoDiv.innerHTML = "";
        return;
      }

      // Limpiar mensaje de error
      mensajeDiv.textContent = "";
      
      // Convertir a número y verificar si es válido
      const numero = Number(numeroIngresado);
      if (isNaN(numero)) {
        mensajeDiv.textContent = "Por favor, ingrese un número válido.";
        resultadoDiv.innerHTML = "";
        return;
      }

      // Calcular el doble
      const doble = numero * 2;

      // Mostrar el resultado
      resultadoDiv.innerHTML = `<p class="text-success">El doble de ${numero} es ${doble}.</p>`;

      // Limpiar el campo de entrada
      document.getElementById("numero").value = "";
    }

// Función para verificar si un número es palíndromo
    let numerosVerificados = [];

    function verificarPalindromo() {
      const numeroIngresado = document.getElementById("numero").value;
      const mensajeDiv = document.getElementById("mensaje");
      const resultadoDiv = document.getElementById("resultado");
      
      // Validació si el input queda vacio
      if (!numeroIngresado) {
        mensajeDiv.textContent = "Por favor, ingrese un número.";
        mensajeDiv.className = "text-danger mt-2";
        resultadoDiv.innerHTML = "";
        return;
      }
      
      // Limpiar mensaje de error
      mensajeDiv.textContent = "";
      
      // Convertir a número y verificar si es válido
      const numero = Number(numeroIngresado);
      if (isNaN(numero)) {
        mensajeDiv.textContent = "Por favor, ingrese un número válido.";
        mensajeDiv.className = "text-danger mt-2";
        return;
      }
      
      const esPalindromo = verificarEsPalindromo(numero);
      
      // Guardar en el historial
      const resultadoTexto = `${numero} ${esPalindromo ? 'SÍ es' : 'NO es'} un número palíndromo`;
      numerosVerificados.push(resultadoTexto);
      
      // Mostrar resultado actual
      if (esPalindromo) {
        resultadoDiv.innerHTML = `<div class="alert alert-success">✅ ${numero} SÍ es un número palíndromo</div>`;
      } else {
        resultadoDiv.innerHTML = `<div class="alert alert-danger">❌ ${numero} NO es un número palíndromo</div>`;
      }
      
      // Actualizar el historial
      actualizarLista();
      
      // Limpiar el campo de entrada
      document.getElementById("numero").value = "";
    }
    
    // Función para verificar si un número es palíndromo
    function verificarEsPalindromo(numero) {
      // Convertir el número a string
      const numeroStr = Math.abs(numero).toString(); // Usar valor absoluto para números negativos
      
      // Invertir el string
      const numeroInvertido = numeroStr.split('').reverse().join('');
      
      // Comparar el original con el invertido
      return numeroStr === numeroInvertido;
    }
    
    // Función para actualizar la lista de números verificados
    function actualizarLista() {
      const listaElement = document.getElementById("listaNumeros");
      
      // Limpiar la lista actual
      listaElement.innerHTML = "";
      
      // Volver a crear todos los elementos del historial
      numerosVerificados.forEach((texto) => {
        let item = document.createElement("li");
        item.className = "list-group-item";
        item.innerHTML = texto;
        listaElement.appendChild(item);
      });
    }

    let contador = 0;  // Empieza en 0
    
    function incrementarContador() {
      
      contador++;  // Suma 1 al valor actual
      
    
      document.getElementById("numeroContador").textContent = contador;
      
      // Mostrar mensaje 
      const mensajeDiv = document.getElementById("mensaje");
      mensajeDiv.textContent = `✅ ¡Incrementado! Ahora es ${contador}`;
      
      
      
    }

     let tareas = [];
// Función para agregar tareas a la lista
    function agregarTareas() {
    const tarea = document.getElementById("tareas").value;
    if (!tarea) {
    document.getElementById("mensaje").textContent = "Por favor, ingrese una tarea.";
    return;
    }

    document.getElementById("mensaje").textContent = "";
    tareas.push(tarea.toUpperCase());
    document.getElementById("listaTareas").innerHTML = "";
    tareas.forEach((t) => {
    let item = document.createElement("li");
    item.className = "list-group-item";
    item.innerHTML = t;
    document.getElementById("listaTareas").appendChild(item);
    });
    document.getElementById("tareas").value = "";
    }

     let frutas = [];
// Función para agregar frutas a la lista
    function agregarFrutas() {
    const fruta = document.getElementById("frutas").value;
    if (!fruta) {
    document.getElementById("mensaje").textContent = "Por favor, ingrese una fruta.";
    return;
    }

    document.getElementById("mensaje").textContent = "";
    frutas.push(fruta.toUpperCase());
    document.getElementById("listaFrutas").innerHTML = "";
    frutas.forEach((f) => {
    let item = document.createElement("li");
    item.className = "list-group-item";
    item.innerHTML = f;
    document.getElementById("listaFrutas").appendChild(item);
    });
    document.getElementById("frutas").value= "";
    }
