// 🎪 Encuentro Maker Medellín 2026
// Aquí vive toda la lógica del formulario.
// Arranca leyendo los dos ejemplos resueltos. Ese es el patrón. 👇


// ✅ RESUELTO 1: mostrar u ocultar los datos de facturación

const checkFactura = document.getElementById("requiere-factura");
const datosFactura = document.getElementById("datos-factura");

function alternarDatosFactura() {
  if (checkFactura.checked) {
    datosFactura.classList.remove("oculto");
  } else {
    datosFactura.classList.add("oculto");
  }
}

checkFactura.addEventListener("change", alternarDatosFactura);


// ✅ RESUELTO 2: envío del formulario y panel de confirmación

const formulario = document.getElementById("formulario-inscripcion");
const panelConfirmacion = document.getElementById("panel-confirmacion");
const confirmacionTexto = document.getElementById("confirmacion-texto");
const btnVolver = document.getElementById("btn-volver");

function enviarFormulario(evento) {
  evento.preventDefault();

  // 👀 Ojo: el valor se lee aquí adentro, no arriba. ¿Por qué?
  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;

  confirmacionTexto.textContent =
    "Gracias " + nombre + ". Enviamos la confirmación al correo " + correo + ".";

  formulario.classList.add("oculto");
  panelConfirmacion.classList.remove("oculto");
}

function volverAlFormulario() {
  panelConfirmacion.classList.add("oculto");
  formulario.classList.remove("oculto");
}

formulario.addEventListener("submit", enviarFormulario);
btnVolver.addEventListener("click", volverAlFormulario);


//✍️ FEATURE 1: contador de caracteres en observaciones

const observaciones = document.getElementById("observaciones");

const maxCaracteres = 200;

observaciones.maxLength = maxCaracteres;

const contador = document.createElement("small");
contador.classList.add("contador");


observaciones.parentElement.appendChild(contador);

observaciones.addEventListener("input", function () {

  contador .textContent = observaciones.value.length +"/" + maxCaracteres;

  if (observaciones.value.length >= 200) {
    contador.classList.add("contador--limite");
    contador.classList.remove("contador--alerta");
   
  } else if (observaciones.value.length >= 150) {
    contador.classList.add("contador--alerta");
    contador.classList.remove("contador--limite");

  } else {
    contador.classList.remove("contador--alerta");
    contador.classList.remove("contador--limite");
  }     
});



// 📧 FEATURE 2: validación del correo electrónico

const correo = document.getElementById("correo");

const mensajeErrorcorreo = document.createElement("small");
mensajeErrorcorreo.classList.add("mensaje-error");
correo.parentElement.appendChild(mensajeErrorcorreo);

correo.addEventListener("blur", function () {
  const valor = correo.value.trim();

   
   const partes = valor.split("@");
   const correoValido =
    partes.length === 2 &&
    partes[0] !== "" &&
    partes[1] !== "" &&
    partes[1].includes(".");

  if (valor === "") {
    mensajeErrorcorreo.textContent = "El correo es obligatorio.";
    correo.classList.add("campo__control--error");
    correo.classList.remove("campo__control--valido");

  } else if (!correoValido) {
    mensajeErrorcorreo.textContent = "Escribe un correo válido, por ejemplo nombre@dominio.com";

    correo.classList.add("campo__control--error");
    correo.classList.remove("campo__control--valido");
    

  } else {
    mensajeErrorcorreo.textContent = "";
    correo.classList.add("campo__control--valido");
    correo.classList.remove("campo__control--error");
   
  }

});




// 🎟️ FEATURE 3: límite de talleres seleccionables

document.addEventListener("DOMContentLoaded", function () {

    const talleres = document.querySelectorAll('input[name="taller"]');

    const contadorTalleres = document.createElement("small");

    contadorTalleres.textContent = "Talleres seleccionados: 0 de 2";

    document.getElementById("grupo-talleres").appendChild(contadorTalleres);

    console.log(talleres);

    talleres.forEach(function (taller) {

    taller.addEventListener("change", function () {

        const seleccionados = document.querySelectorAll('input[name="taller"]:checked');

        console.log(seleccionados.length);

        contadorTalleres.textContent = "Talleres seleccionados: " + seleccionados.length + " de 2";

        if (seleccionados.length >=2) {
          talleres.forEach(function (taller) {

            if (!taller.checked){
              taller.disabled = true;

            }
          });
        } else {
          talleres.forEach(function (taller) {
            taller.disabled = false;
          });
        }
    });
});

});




// 💰 FEATURE 4: cálculo del total de la inscripción




// 👥 FEATURE 5: registro de acompañantes
