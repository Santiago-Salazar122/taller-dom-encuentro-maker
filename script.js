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


const modalidades = document.querySelectorAll('input[name="modalidad"]');

const adicionales = document.querySelectorAll('input[name="adicional"]');

const valorTotal = document.getElementById("valor-total");


function calcularTotal() {

    let total = 0;

    modalidades.forEach(function (modalidad) {

        if (modalidad.checked) {

            total += Number(modalidad.dataset.precio);

        }

    });


    adicionales.forEach(function (adicional) {

        if (adicional.checked) {

            total += Number(adicional.dataset.precio);

        }

    });

     // se muestra en total es signo dinero.
     // tolocal... hace que el resultado del dinero se muestre en pesos colombianos.
    valorTotal.textContent = "$" + total.toLocaleString("es-CO");

}


modalidades.forEach(function (modalidad) {

    modalidad.addEventListener("change", function () {

        calcularTotal();

    });

});


adicionales.forEach(function (adicional) {

    adicional.addEventListener("change", function () {

        calcularTotal();

    });

});


calcularTotal();




// 👥 FEATURE 5: registro de acompañantes

const nombreAcompanante = document.getElementById("acompanante-nombre");
//estamos guardando cada elemente html en una variable para poder manipularlo y leer su valor.
const parentescoAcompanante = document.getElementById("acompanante-parentesco");

const btnAgregarAcompanante = document.getElementById("btn-agregar-acompanante");

const listaAcompanantes = document.getElementById("lista-acompanantes");


btnAgregarAcompanante.addEventListener("click", function () {
//cuando se hace click en el boton agg acompañante se ejecuta la funicon.
    console.log("Se hizo clic en agregar acompañante");
    //probar en consola que se hace click en el boton agregar acompañante.

    const nombre = nombreAcompanante.value.trim();
    //obtiene lo que escriba en el campo nombre 
    //trim elimina espacios vacios al inicio y al final. 

    if (nombre === "") {

      //si el campo nombre esta vacio, se muestra alerta de escriba el nombre del acompañante. 

      alert("Escriba el nombre del acompañante ");
      return;
        //detiene la funcion si el campo nombres esta vacio y no permite agregar el acompañante a la lista.  
    }

        //cuenta cuantos hijos tiene la lista 
    if (listaAcompanantes.children.length >=4) {
      alert( "no puedes agregar mas de 4 acompañantes ");
      return;
      //si hay mas de 4 acompañantes muestra el mesaje y detiene la funcion.
    }

    const parentesco = parentescoAcompanante.value;
    
     //creamos un elemento li para agregarlo a la lista de acompañantes.
    const item = document.createElement("li");
    //item para agregar el nombre y parentesco del acompañante a la lista de acompañantes.
    item.textContent = nombre + " - " + parentesco;

    //creaos un boton para aeliminar cada acompañante de la lista de acompañantes.
    const btnEliminar = document.createElement("button");

    btnEliminar.textContent = "Eliminar";   //boton para eliminar el acompañante.

    btnEliminar.addEventListener("click", function () {
      item.remove();  //cuando se hace click en el boton eliminar se elimina el acompañante de la lista.
    });


    item.appendChild(btnEliminar);    //se pone el boton a cada acompañante aggdo. 

    listaAcompanantes.appendChild(item);

});