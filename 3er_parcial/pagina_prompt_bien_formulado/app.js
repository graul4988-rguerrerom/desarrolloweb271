// 1. Variable con mi nombre
var miNombre = "Raúl Guerrero";

// 2. Arreglo con las 4 carreras (cada carrera es un objeto)
var carreras = [
  {
    nombre: "Ingeniería en Software",
    duracion: "9 cuatrimestres",
    descripcion: "Aprenderás a diseñar, programar y probar sistemas de software."
  },
  {
    nombre: "Ingeniería en Sistemas Embebidos",
    duracion: "9 cuatrimestres",
    descripcion: "Trabajarás con microcontroladores, sensores y electrónica programable."
  },
  {
    nombre: "Ingeniería Industrial",
    duracion: "9 cuatrimestres",
    descripcion: "Mejorarás procesos de producción para que sean más eficientes."
  },
  {
    nombre: "Ingeniería Financiera",
    duracion: "9 cuatrimestres",
    descripcion: "Evaluarás proyectos e inversiones usando matemáticas y finanzas."
  }
];

// 3. Muestra mi nombre en la página
function mostrarAutor() {
  document.getElementById("autor").innerHTML = "Página creada por " + miNombre;
}

// 4. Muestra la lista de carreras con un botón en cada una
function mostrarCarreras() {
  var html = "";

  for (var i = 0; i < carreras.length; i++) {
    html = html + '<div class="carrera">' +
           '<span>' + carreras[i].nombre + '</span>' +
           '<button onclick="mostrarDetalle(' + i + ')">Ver detalle</button>' +
           '</div>';
  }

  document.getElementById("carreras").innerHTML = html;
}

// 5. Muestra el detalle de la carrera elegida en el elemento con id "resultado"
function mostrarDetalle(posicion) {
  var carrera = carreras[posicion];

  document.getElementById("resultado").innerHTML =
    "<strong>" + carrera.nombre + "</strong><br>" +
    "Duración: " + carrera.duracion + "<br>" +
    carrera.descripcion;
}

// 6. Al cargar la página se ejecutan las dos funciones
mostrarAutor();
mostrarCarreras();
