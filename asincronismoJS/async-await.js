/*
PROBLEMA: PUBLICAR VIDEO CON ASYNC/AWAIT (LA SOLUCIÓN MODERNA)
*/

console.log("=== INICIO: Publicando video ===\n");

//=============================================================
// PASO 1: Función que valida el video (devuelve una PROMESA)


function validarVideo(tamaño) {
    console.log("1. Validando video de " + tamaño + " MB...");
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Regla: el video no puede pesar más de 100 MB
            if (tamaño > 100) {
                reject(new Error("ERROR: El video pesa " + tamaño + " MB (máximo 100 MB)"));
            } else {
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
// PASO 2: Función que sube el video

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
// PASO 3: Función que procesa el video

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
// PASO 4: Función que publica el video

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
// FUNCIÓN PRINCIPAL CON EL USO DE ASYNC/AWAIT
//Se obtiene un codigo mucho más limpio, lineal y fácil de entender, 
// sin necesidad de anidar .then() ni manejar múltiples callbacks 


async function publicarVideoCompleto() {
    try {
        
        const video = await validarVideo(75);      // Espera a que valide
        const videoSubido = await subirVideo(video);   // Espera a que suba
        const videoProcesado = await procesarVideo(videoSubido); // Espera a que procese
        const publicacion = await publicarVideo(videoProcesado); // Espera a que publique
        
        // ¡TODO SALIÓ BIEN! Mostramos el resultado final
        console.log("=================================");
        console.log("🎉 " + publicacion.mensaje);
        console.log("   ID Publicación: " + publicacion.idPublicacion);
        console.log("   Video ID: " + publicacion.videoId);
        console.log("=================================");
        console.log("\n=== FIN DEL PROGRAMA (Async/Await) ===");
        
    } catch (error) {
        // ¡UN SOLO try/catch captura TODOS los errores!
        // EXACTAMENTE igual que en código síncrono tradicional
        console.error("\n❌ " + error.message);
        console.log("=== PROGRAMA TERMINADO POR ERROR ===");
    }
}

//=============================================================
// EJECUTAMOS la función principal
//=============================================================

publicarVideoCompleto();