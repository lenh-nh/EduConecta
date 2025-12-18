let racha = 0;

/* SUBIR RACHA */
function subirRacha() {
    racha++;
    document.getElementById("racha").textContent = racha;
}

/* TAREA TRADUCCIÓN */
function responderTraduccion(correcto) {
    const feedback = document.getElementById("feedbackTraduccion");

    if (correcto) {
        feedback.textContent = "✅ ¡Correcto! +1 racha 🌱";
        subirRacha();
    } else {
        feedback.textContent = "❌ Inténtalo otra vez 🐣";
    }
}

/* TAREA IMAGEN */
function asociar(correcto) {
    const feedback = document.getElementById("feedbackImagen");

    if (correcto) {
        feedback.textContent = "✅ Muy bien, es LIBRO 📘";
        subirRacha();
    } else {
        feedback.textContent = "❌ No es correcto, prueba de nuevo";
    }
}

/* TAREA CREOLE */
function creole(correcto) {
    const feedback = document.getElementById("feedbackCreole");

    if (correcto) {
        feedback.textContent = "✅ ¡Exacto! mesi = gracias 💖";
        subirRacha();
    } else {
        feedback.textContent = "❌ Casi, inténtalo otra vez";
    }
}
