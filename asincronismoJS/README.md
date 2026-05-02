# Asincronismo en JavaScript

### Introducción

El asincronismo es una característica de JavaScript especialmente durante las operaciones de entrada y salida.

Según KeepCoding (2023), una función asíncrona es aquella que no se ejecuta de manera secuencial, sino que se coloca en una pila de eventos y se ejecuta cuando el event loop lo permite, lo que hace que el programa siga funcionando mientras espera resultados, como la lectura de bases de datos o la carga de recursos externos.

En JavaScript, las funciones asíncronas se definen con la palabra clave `async` antes de la palabra clave `function`. La palabra clave `async` indica que la función devolverá una promesa, que se resolverá o rechazará dependiendo del resultado de la operación asíncrona. Y la palabra `await` pausará la ejecución de dicha función hasta que la operación se complete y posteriormente devolverá el resultado o manejará el error. Esto permite un control más claro y conciso sobre el flujo del código.

### ¿Cuál es el funcionamiento de los callbacks?

Un callback es una función que se pasa como argumento a otra función y que se ejecuta después de que ocurra la operación asíncrona.

En otras palabras, se le pide a la función que realice una determinada tarea que puede tardar (tales como leer un archivo o hacer una petición a un servidor). Y cuando dicha tarea termine, no devuelva el valor directamente, sino que ejecute la función que se pasa como argumento.

La principal desventaja de los callbacks es el anidamiento de múltiples funciones que a su vez llaman a otras funciones, lo que provoca un problema en el código llamado "Callback Hell" (KeepCoding, 2023).

### ¿Cómo mejora el uso de promesas?

Una Promesa es un objeto que representa el valor de una operación asíncrona y tiene tres estados: _pending_ (pendiente), _fulfilled_ (resuelta con éxito) o _rejected_ (rechazada con un error). Una promesa, en nuestro contexto, es algo que tomará algún tiempo en hacerse realidad.

Las promesas mejoran el problema de anidamiento recuperando el control del flujo que se pierde con los callbacks. A diferencia de los callbacks anidados, las promesas se encadenan usando el método `.then()` para el resultado exitoso y `.catch()` para capturar los errores.

El "Callback Hell" se convierte en una cadena lineal y legible. Cada `.then()` recibe el resultado del anterior y devuelve una nueva promesa. El `.catch()` al final de la cadena captura cualquier error que ocurra en cualquier punto de la cadena de promesas.

Con las promesas no se pasa ninguna función a otra. La función asíncrona devuelve un objeto (la promesa), y se encadena a los `.then`, con lo que hay un mejor control del flujo del código (freeCodeCamp, 2023).

### ¿Cómo se revolucionó el manejo asincrónico con async y await?

`async` y `await` actúan sobre las promesas y las hacen más fáciles de usar.

La palabra clave `async` antes de una función declara que esa función siempre devolverá una promesa, mientras que `await` solo puede usarse dentro de una función declarada con `async` y su tarea es pausar la ejecución de la función asíncrona hasta que la promesa que le sigue se resuelva o rechace, y luego devuelve el valor de la promesa resuelta.

`async/await` es el método más actual y sencillo para tratar el asincronismo porque permite escribir código asíncrono que se lee y se comporta exactamente como código síncrono, sin los `.then` y `.catch` encadenados (freeCodeCamp, 2023).

## Problema de ejemplo

Para comprender el asincronismo en JavaScript, se presenta el problema de la subida de un video a una plataforma digital:

**Situación:** Un usuario elige un video y hace clic en "Publicar".

**Pasos del proceso:**

1. Validar el video (tamaño, formato)
2. Subir el archivo al servidor
3. Procesar el video (generar miniaturas, comprimir)
4. Publicar en el feed de amigos

**Regla:** Si algún paso falla, el proceso se detiene y se informa al usuario y cada proceso requiere un tiempo determinado para su validación.

## Ejemplos prácticos

| Archivo          | Descripción                                  |
| ---------------- | -------------------------------------------- |
| 1-callbacks.js   | Ejemplo con callbacks (Callback Hell)        |
| 2-promesas.js    | Ejemplo con promesas (encadenamiento.then()) |
| 3-async-await.js | Ejemplo con async/await (sintaxis síncrona)  |

### Cómo ejecutar cada programa:

```bash
node callbacks.js
node promesas.js
node async-await.js

### Conclusión

La evolución es clara y cada etapa mejora a la anterior. Los callbacks son necesarios para entender los fundamentos, pero son peligrosos e insostenibles para lógica compleja. Las promesas fueron la gran solución que introdujo el encadenamiento y el manejo unificado de errores, resolviendo el "Callback Hell". Finalmente, `async/await` revolucionó la forma de escribir JavaScript al permitir una sintaxis síncrona para código asíncrono, mejorando drásticamente la legibilidad y la experiencia de desarrollo.

Referencias

freeCodeCamp. (2023, 26 de junio). JavaScript Asíncrono: Explicación de callbacks, promesas, y async/await. https://www.freecodecamp.org/espanol/news/javascript-asincrono-explicacion-de-callbacks-promesas-y-async-await/

KeepCoding. (2023, 8 de agosto). Ejercicio sobre función asíncrona: bucle asíncrono con callbacks. https://keepcoding.io/blog/ejercicio-sobre-funcion-asincrona/

```
