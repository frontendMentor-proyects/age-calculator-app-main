const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (e) {
  e.preventDefault();

  validarFormulario();
});

function validarFormulario() {
  //seleccionar los inputs
  const inputDay = document.getElementById("day");
  const inputMonth = document.getElementById("month");
  const inputYear = document.getElementById("year");

  // recoger valores
  const d = inputDay.value;
  const m = inputMonth.value;
  const y = inputYear.value;

  //variable de control
  let valido = true;

  //limpiar campos
  [inputDay, inputMonth, inputYear].forEach(limpiarError);

  //validar los campos vacíos
  if (!d) {
    mostrarError(inputDay, "This field is required");
    valido = false;
  }

  if (!m) {
    mostrarError(inputMonth, "This field is required");
    valido = false;
  }

  if (!y) {
    mostrarError(inputYear, "This field is required");
    valido = false;
  }

  // valicion ok
  if (!valido) return;

  // parseamos las fechas obtenidos
  const day = parseInt(d);
  const month = parseInt(m);
  const year = parseInt(y);

  // validamos los rangos de fechas
  if (day < 1 || day > 30) {
    mostrarError(inputDay, "Must be a valid day");
    valido = false;
  }

  if (month < 1 || month > 12) {
    mostrarError(inputMonth, "Must be a valid month");
    valido = false;
  }

  if (year > new Date().getFullYear()) {
    mostrarError(inputYear, "Must be in past");
    valido = false;
  }

  //validar la fecha real
  const fecha = new Date(year, month - 1, day);

  if (
    fecha.getFullYear() !== year ||
    fecha.getMonth() !== month - 1 ||
    fecha.getDate() !== day
  ) {
    mostrarError(inputDay, "Must be a valid date");
    valido = false;
  }

  //validacion todo ok
  if (!valido) return;

  //calcular edad
  calcularEdad(fecha);
}

// funciones auxiliares
function mostrarError(input, mensaje) {
  input.classList.add("border-red-500");

  const error = input.parentElement.querySelector(".error");
  error.textContent = mensaje;

  const label = input.parentElement.querySelector(".label");
  label.classList.add("text-red-500");
}

function limpiarError(input) {
  input.classList.remove("border-red-500");

  const error = input.parentElement.querySelector(".error");
  error.textContent = "";

  const label = input.parentElement.querySelector(".label");
  label.classList.remove("text-red-500");
}

function calcularEdad(fecha) {
  const hoy = new Date();

  //calcular los años meses y dias
  let years = hoy.getFullYear() - fecha.getFullYear();
  let months = hoy.getMonth() - fecha.getMonth();
  let days = hoy.getDate() - fecha.getDate();


  if (days < 0) {
    months--;
    days += 30;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  

  //inyectar los resultados al html
  document.querySelector(".day").textContent = days;
  document.querySelector(".year").textContent = years;
  document.querySelector(".month").textContent = months;
}
