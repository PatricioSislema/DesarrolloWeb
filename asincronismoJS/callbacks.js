/*
PROBLEMA: PUBLICAR VIDEO CON CALLBACKS (FORMA ANTIGUA)

Este programa simula el proceso de publicar un video en una red social.
Las funciones implementadas serán:

1. Validar el video 
2. Subir el archivo al servidor
3. Procesar el video 
4. Publicar el video

Esto genera el problema conocido como "Callback Hell" o "Pirámide de la Muerte"
debido a que cada callback va dentro del anterior, creando anidamiento excesivo.
*/

//=============================================================
// Programa para subir y publicar un video en una red social (versión simple)

console.log("=== INICIO: Publicando video ===\n");

//=============================================================
// PASO 1: Función que valida el video

function validarVideo(tamaño, callback) {
    console.log("1. Validando video de " + tamaño + " MB...");

    setTimeout(() => {
        // Regla: el video no puede pesar más de 100 MB
        if (tamaño > 100) {
            const error = new Error("ERROR: El video pesa " + tamaño + " MB (máximo 100 MB)");
            callback(error, null);
        } else {
            const info = { 
                id: 1, 
                tamaño: tamaño, 
                estado: "validado" 
            };
            console.log("   ✅ Video validado\n");
            callback(null, info);
        }
    }, 500); // Esto genera una demora de 0.5 segundos para la simulación del asincronismo
}

//=============================================================
// PASO 2: Función que sube el video al servidor

function subirVideo(video, callback) {
    console.log("2. Subiendo video ID " + video.id + "...");
    
    // El setTimeout simula una subida que tarda 1 segundo
    setTimeout(() => {
        // Simulamos un error aleatorio (30% de probabilidad)
        const errorAleatorio = Math.random() < 0.3; // 30% de fallo
        
        if (errorAleatorio) {
            const error = new Error("ERROR: Se perdió la conexión");
            callback(error, null);
        } else {
            // Subida exitosa
            const resultado = { 
                id: video.id, 
                url: "http://iti.com/video.mp4" 
            };
            console.log("   ✅ Video subido\n");
            callback(null, resultado);
        }
    }, 1000); // 1 segundo simulando subida
}

//=============================================================
// PASO 3: Función que procesa el video

function procesarVideo(video, callback) {
    console.log("3. Procesando video " + video.id + "...");
    
    // Simulamos el procesamiento que tarda 0.8 segundos
    setTimeout(() => {
        const resultado = {
            id: video.id,
            url: video.url,
            miniaturas: 3,
            duracion: "2:30"
        };
        console.log("   ✅ Video procesado\n");
        callback(null, resultado);
    }, 800); // 0.8 segundos
}

//=============================================================
// PASO 4: Función que publica el video

function publicarVideo(video, callback) {
    console.log("4. Publicando video " + video.id + "...");
    
    // Simulamos la publicación que tarda 0.5 segundos
    setTimeout(() => {
        const publicacion = {
            idPublicacion: 123,
            videoId: video.id,
            mensaje: "¡Video publicado!"
        };
        console.log("   ✅ Video publicado correctamente\n");
        callback(null, publicacion);
    }, 500); // 0.5 segundos
}

//=============================================================
// CALLBACK HELL: Anidamiento excesivo de funciones callback
// Aquí usamos las 4 funciones una dentro de otra(Anidamiento).
//=============================================================

// Llamamos a la primera función (validar). Le pasamos el callback que se ejecutará cuando termine.
validarVideo(75, (errorValidar, video) => {
    // PRIMER NIVEL DE ANIDAMIENTO
    if (errorValidar) {
        console.error("\n❌ " + errorValidar.message);
        console.log("=== PROGRAMA TERMINADO POR ERROR EN VALIDACIÓN ===");
        return; // Salimos para no seguir ejecutando
    }
    
    // Si no hay error, llamamos a subirVideo, pasándole el resultado de validación
    subirVideo(video, (errorSubida, videoSubido) => {
        // SEGUNDO NIVEL DE ANIDAMIENTO
        if (errorSubida) {
            console.error("\n❌ " + errorSubida.message);
            console.log("=== PROGRAMA TERMINADO POR ERROR EN SUBIDA ===");
            return;
        }
        
        // Si no hay error, llamamos a procesarVideo
        procesarVideo(videoSubido, (errorProcesado, videoProcesado) => {
            // TERCER NIVEL DE ANIDAMIENTO
            if (errorProcesado) {
                console.error("\n❌ " + errorProcesado.message);
                console.log("=== PROGRAMA TERMINADO POR ERROR EN PROCESAMIENTO ===");
                return;
            }
            
            // Si no hay error, llamamos a publicarVideo
            publicarVideo(videoProcesado, (errorPublicacion, publicacion) => {
                // CUARTO NIVEL DE ANIDAMIENTO
                if (errorPublicacion) {
                    console.error("\n❌ " + errorPublicacion.message);
                    console.log("=== PROGRAMA TERMINADO POR ERROR EN PUBLICACIÓN ===");
                    return;
                }
                
                // ¡TODO SALIÓ BIEN! Mostramos el resultado final
                console.log("=================================");
                console.log(publicacion.mensaje);
                console.log("   ID Publicación: " + publicacion.idPublicacion);
                console.log("   Video ID: " + publicacion.videoId);
                console.log("=================================");
                console.log("\n=== FIN DEL PROGRAMA ===");
            });
        });
    });
});

