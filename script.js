const PASSWORD = "18/07/2026";

// =============================
// CAMBIAR DE PANTALLA
// =============================

function mostrarPantalla(id) {

    const pantallas = document.querySelectorAll(".pantalla");

    pantallas.forEach(function (pantalla) {
        pantalla.classList.remove("activa");
    });

    const nuevaPantalla = document.getElementById(id);

    if (nuevaPantalla) {
        nuevaPantalla.classList.add("activa");
    }
}


// =============================
// PREGUNTAS
// =============================

const preguntas = [

    {
        pregunta: "¿Cómo nos conocimos?",

        respuestas: [
            "Por Maxwell ",
            "Por internet ",
            "En el colegio"
        ],

        correcta: 0
    },

    {
        pregunta: "¿Cuándo empezamos?",

        respuestas: [
            "10 de noviembre de 2025 ",
            "14 de febrero de 2025",
            "18 de julio de 2026"
        ],

        correcta: 0
    },

    {
        pregunta: "¿Quién se escapó primero del colegio?",

        respuestas: [
            "Steven ",
            "Adriana",
            "Los dos al mismo tiempo"
        ],

        correcta: 1
    },

    {
        pregunta: "¿Qué nos pasó con la moto?",

        respuestas: [
            "Nos fuimos de paseo",
            "Nos caímos ",
            "La vendimos"
        ],

        correcta: 1
    },

    {
        pregunta: "¿Cuál es nuestra canción?",

        respuestas: [
            "Stand by Me ",
            "4 babys",
            "Yellow"
        ],

        correcta: 0
    }

];


let preguntaActual = 0;
let puntos = 0;


// =============================
// VERIFICAR CONTRASEÑA
// =============================

function verificarPassword() {

    const input = document.getElementById("password");

    const error = document.getElementById("error-password");


    if (!input || !error) {
        return;
    }


    const contraseña = input.value.trim();


    if (contraseña === PASSWORD) {

        error.textContent = "";

        input.value = "";

        preguntaActual = 0;

        puntos = 0;

        mostrarPantalla("recuerdas");

        mostrarPregunta();

    } else {

        error.textContent =
            "Mmm... esa no es. Intenta otra vez 👀❤️";

        input.value = "";

        input.focus();
    }
}


// =============================
// MOSTRAR PREGUNTA
// =============================

function mostrarPregunta() {

    const preguntaElemento =
        document.getElementById("pregunta");

    const respuestasElemento =
        document.getElementById("respuestas");

    const contadorElemento =
        document.getElementById("contador");

    const resultadoElemento =
        document.getElementById("resultado-pregunta");


    if (
        !preguntaElemento ||
        !respuestasElemento ||
        !contadorElemento ||
        !resultadoElemento
    ) {
        return;
    }


    const pregunta =
        preguntas[preguntaActual];


    if (!pregunta) {
        return;
    }


    preguntaElemento.textContent =
        pregunta.pregunta;


    respuestasElemento.innerHTML = "";

    resultadoElemento.textContent = "";


    pregunta.respuestas.forEach(
        function (respuesta, indice) {

            const boton =
                document.createElement("button");


            boton.className =
                "respuesta";


            boton.type =
                "button";


            boton.textContent =
                respuesta;


            boton.addEventListener(
                "click",
                function () {

                    comprobarRespuesta(indice);

                }
            );


            respuestasElemento.appendChild(boton);

        }
    );


    contadorElemento.textContent =
        "Pregunta " +
        (preguntaActual + 1) +
        " de " +
        preguntas.length;
}


// =============================
// COMPROBAR RESPUESTA
// =============================

function comprobarRespuesta(indice) {

    const resultado =
        document.getElementById(
            "resultado-pregunta"
        );


    const botones =
        document.querySelectorAll(
            ".respuesta"
        );


    botones.forEach(
        function (boton) {

            boton.disabled = true;

        }
    );


    if (
        indice ===
        preguntas[preguntaActual].correcta
    ) {

        puntos++;


        resultado.textContent =
            "¡Correcto! wujuu.";

    } else {

        resultado.textContent =
            "Nooo... tenemos que hablar de tu memoria.";

    }


    setTimeout(
        function () {

            preguntaActual++;


            if (
                preguntaActual <
                preguntas.length
            ) {

                mostrarPregunta();

            } else {

                terminarPreguntas();

            }

        },
        1600
    );
}


// =============================
// TERMINAR PREGUNTAS
// =============================

function terminarPreguntas() {

    const preguntaElemento =
        document.getElementById("pregunta");

    const respuestasElemento =
        document.getElementById("respuestas");

    const contadorElemento =
        document.getElementById("contador");

    const resultadoElemento =
        document.getElementById(
            "resultado-pregunta"
        );


    let mensaje;


    if (puntos === 5) {

        mensaje =
            " Memoria perfecta.";

    } else if (puntos >= 3) {

        mensaje =
            " Bastante bien. Sabes bastante de nosotros.";

    } else {

        mensaje =
            "Tenemos que repasar nuestra historia.";

    }


    preguntaElemento.textContent =
        "Terminaste.";


    respuestasElemento.innerHTML =
        "<div class='mensaje-gracioso'>" +
        "<h3>" +
        puntos +
        " / " +
        preguntas.length +
        "</h3>" +
        "<p>" +
        mensaje +
        "</p>" +
        "</div>";


    resultadoElemento.textContent =
        "Ahora vamos a recordar algunas cosas...";


    contadorElemento.textContent = "";


    setTimeout(
        function () {

            mostrarPantalla("historia");

        },
        3000
    );
}


// =============================
// RECUERDO DEL BAÑO
// =============================

function mostrarBaño() {

    const recuerdo =
        document.getElementById(
            "recuerdo-bano"
        );


    if (recuerdo) {

        recuerdo.classList.add("mostrar");

    }
}


// =============================
// CARTAS
// =============================

const textosCartas = {

    "extrañas":
        "hola si me extrañas yo tambien te extraño,veamonos",

    "triste":
        "te amo mucho mi bebe no se porque diablos estoy haciendo esto.",

    "sonrisa":
        "recuerda que cagaste en mi casa, cochino "

};


// =============================
// ABRIR CARTA
// =============================

function abrirCarta(tipo) {

    const contenedor =
        document.getElementById(
            "carta-contenido"
        );


    const texto =
        document.getElementById(
            "texto-carta"
        );


    if (
        !contenedor ||
        !texto
    ) {
        return;
    }


    if (textosCartas[tipo]) {

        texto.textContent =
            textosCartas[tipo];


        contenedor.classList.add(
            "mostrar"
        );

    }
}


// =============================
// CERRAR CARTA
// =============================

function cerrarCarta() {

    const contenedor =
        document.getElementById(
            "carta-contenido"
        );


    if (contenedor) {

        contenedor.classList.remove(
            "mostrar"
        );

    }
}


// =============================
// CORAZONES
// =============================

function crearCorazon() {

    const contenedor =
        document.querySelector(
            ".hearts"
        );


    if (!contenedor) {
        return;
    }


    const corazon =
        document.createElement(
            "div"
        );


    corazon.className =
        "heart";


    corazon.textContent =
        Math.random() > 0.5
            ? "♡"
            : "♥";


    corazon.style.left =
        Math.random() * 100 + "%";


    corazon.style.fontSize =
        12 +
        Math.random() * 20 +
        "px";


    corazon.style.animationDuration =
        5 +
        Math.random() * 6 +
        "s";


    contenedor.appendChild(
        corazon
    );


    setTimeout(
        function () {

            corazon.remove();

        },
        12000
    );
}


// =============================
// INICIAR
// =============================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        mostrarPregunta();

        setInterval(
            crearCorazon,
            900
        );

    }
);