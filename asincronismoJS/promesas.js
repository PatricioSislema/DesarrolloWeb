/*
PROBLEMA: PUBLICAR VIDEO CON PROMESAS (MEJORA DE CALLBACKS)


Este programa hara uso de promesas con el fin de ordenar las operaciones con .then()
en lugar de anidarlas. Esto elimina los "Callbacks Hell".
Además, un solo .catch() permite capturar todos los errores generados.
*/

//=============================================================
// Programa para subir y publicar un video en una red social usando promesas

console.log("=== INICIO: Publicando video ===\n");

//=============================================================
// PASO 1: Función que valida el video (devuelve una PROMESA)

function validarVideo(tamaño) {
    console.log("1. Validando video de " + tamaño + " MB...");
    
    // Retornamos una nueva Promesa
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Regla: el video no puede pesar más de 100 MB
            if (tamaño > 100) {
                // reject = algo salió mal (como el error en callbacks)
                reject(new Error("ERROR: El video pesa " + tamaño + " MB (máximo 100 MB)"));
            } else {
                // resolve = todo salió bien (como callback(null, datos))
                const info = { 
                    id: 1, 
                    tamaño: tamaño, 
                    estado: "validado" 
                };
                console.log("   ✅ Video validado\n");
                resolve(info);
            }
        }, 500);
    });
}

//=============================================================
// PASO 2: Función que sube el video (devuelve una PROMESA)

function subirVideo(video) {
    console.log("2. Subiendo video ID " + video.id + "...");
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulamos un error aleatorio (30% de probabilidad)
            const errorAleatorio = Math.random() < 0.3; // 30% de fallo
            
            if (errorAleatorio) {
                reject(new Error("ERROR: Se perdió la conexión"));
            } else {
                const resultado = { 
                    id: video.id, 
                    url: "http://servidor.com/video.mp4" 
                };
                console.log("   ✅ Video subido\n");
                resolve(resultado);
            }
        }, 1000);
    });
}

//=============================================================
// PASO 3: Función que procesa el video (devuelve una PROMESA)

function procesarVideo(video) {
    console.log("3. Procesando video " + video.id + "...");
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const resultado = {
                id: video.id,
                url: video.url,
                miniaturas: 3,
                duracion: "2:30"
            };
            console.log("   ✅ Video procesado\n");
            resolve(resultado);
        }, 800);
    });
}

//=============================================================
// PASO 4: Función que publica el video (devuelve una PROMESA)

function publicarVideo(video) {
    console.log("4. Publicando video " + video.id + "...");
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const publicacion = {
                idPublicacion: 123,
                videoId: video.id,
                mensaje: "¡Video publicado!"
            };
            console.log("   ✅ Video publicado correctamente\n");
            resolve(publicacion);
        }, 500);
    });
}

//=============================================================
// ENCADENAMIENTO DE PROMESAS se elimina el anidamiento
// Cada .then() recibe el resultado del anterior y devuelve la siguiente promesa
// Un solo .catch() al final captura cualquier error
//=============================================================

validarVideo(75)
    .then(video => {
        // Este .then recibe el resultado de validarVideo
        return subirVideo(video);  // Devolvemos la siguiente promesa
    })
    .then(videoSubido => {
        // Este .then recibe el resultado de subirVideo
        return procesarVideo(videoSubido);  // Devolvemos la siguiente promesa
    })
    .then(videoProcesado => {
        // Este .then recibe el resultado de procesarVideo
        return publicarVideo(videoProcesado);  // Devolvemos la siguiente promesa
    })
    .then(publicacion => {
        // Este .then recibe el resultado de publicarVideo
        // y se muestra el resultado final
        console.log("=================================");
        console.log(publicacion.mensaje);
        console.log("   ID Publicación: " + publicacion.idPublicacion);
        console.log("   Video ID: " + publicacion.videoId);
        console.log("=================================");
        console.log("\n=== FIN DEL PROGRAMA (Promesas) ===");
    })
    .catch(error => {
        // UN SOLO .catch() captura errores de CUALQUIER paso de la cadena
        console.error("\n❌ " + error.message);
        console.log("=== PROGRAMA TERMINADO POR ERROR ===");
    });