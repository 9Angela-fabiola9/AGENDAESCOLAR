'use strict';

$(document).ready(function () {

  // ============================================================
  // SECCION 1: CONSTANTES DEL SISTEMA
  // ============================================================
  const NOMBRE_SISTEMA = 'Agenda Escolar Organizadora';
  const ESTADO_PENDIENTE = 'Pendiente';
  const ESTADO_COMPLETADA = 'Completada';

  // ============================================================
  // SECCION 2: VARIABLES GLOBALES
  // ============================================================
  let tareas = [];
  let filtroActual = 'todos';
  let contadorId = 1;
  let totalPendientes = 0;
  let totalCompletadas = 0;

  // ============================================================
  // SECCION 3: SELECCION DE ELEMENTOS DEL DOM
  // ============================================================

  // --- Formulario ---
  const formTarea = document.getElementById('formTarea');
  const inputTarea = document.getElementById('inputTarea');
  const inputDescripcion = document.getElementById('inputDescripcion');
  const inputMateria = document.getElementById('inputMateria');
  const selectCategoria = document.getElementById('selectCategoria');
  const inputFecha = document.getElementById('inputFecha');
  const inputHora = document.getElementById('inputHora');
  const selectPrioridad = document.getElementById('selectPrioridad');
  const btnLimpiar = document.getElementById('btnLimpiar');

  // --- Mensajes de error ---
  const errorTarea = document.getElementById('errorTarea');
  const errorDescripcion = document.getElementById('errorDescripcion');
  const errorMateria = document.getElementById('errorMateria');
  const errorCategoria = document.getElementById('errorCategoria');
  const errorFecha = document.getElementById('errorFecha');
  const errorHora = document.getElementById('errorHora');
  const errorPrioridad = document.getElementById('errorPrioridad');

  // --- Estadisticas ---
  const statTotal = document.getElementById('statTotal');
  const statPendientes = document.getElementById('statPendientes');
  const statCompletadas = document.getElementById('statCompletadas');
  const statAltaPrioridad = document.getElementById('statAltaPrioridad');

  // --- Otros elementos ---
  const fechaActual = document.getElementById('fechaActual');
  const cuerpoTabla = document.getElementById('cuerpoTabla');
  const mensajeVacio = document.getElementById('mensajeVacio');
  const barraProgreso = document.getElementById('barraProgreso');
  const textoProgreso = document.getElementById('textoProgreso');

  // ============================================================
  // SECCION 4: FUNCIONES AUXILIARES
  // ============================================================

  // ------------------------------------------------------------
  // FUNCION 1: mostrarFechaActual()
  // Muestra la fecha actual en el encabezado.
  // ------------------------------------------------------------
  function mostrarFechaActual() {
    const hoy = new Date();

    const opciones = {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    };

    fechaActual.textContent = hoy.toLocaleDateString('es-GT', opciones);
  }

  // ------------------------------------------------------------
  // FUNCION 2: obtenerClasePrioridad(prioridad)
  // Devuelve la clase CSS segun la prioridad.
  // ------------------------------------------------------------
  function obtenerClasePrioridad(prioridad) {
    if (prioridad === 'Alta') {
      return 'badge-prioridad-alta';
    } else if (prioridad === 'Media') {
      return 'badge-prioridad-media';
    } else {
      return 'badge-prioridad-baja';
    }
  }

  // ------------------------------------------------------------
  // FUNCION 3: obtenerClaseEstado(estado)
  // Devuelve la clase CSS segun el estado.
  // ------------------------------------------------------------
  function obtenerClaseEstado(estado) {
    if (estado === ESTADO_COMPLETADA) {
      return 'badge-completada';
    } else {
      return 'badge-pendiente';
    }
  }

  // ------------------------------------------------------------
  // FUNCION 4: limpiarErrores()
  // Limpia mensajes de error y estilos.
  // ------------------------------------------------------------
  function limpiarErrores() {
    errorTarea.textContent = '';
    errorDescripcion.textContent = '';
    errorMateria.textContent = '';
    errorCategoria.textContent = '';
    errorFecha.textContent = '';
    errorHora.textContent = '';
    errorPrioridad.textContent = '';

    inputTarea.classList.remove('campo-error', 'campo-ok');
    inputDescripcion.classList.remove('campo-error', 'campo-ok');
    inputMateria.classList.remove('campo-error', 'campo-ok');
    selectCategoria.classList.remove('campo-error', 'campo-ok');
    inputFecha.classList.remove('campo-error', 'campo-ok');
    inputHora.classList.remove('campo-error', 'campo-ok');
    selectPrioridad.classList.remove('campo-error', 'campo-ok');
  }

  // ------------------------------------------------------------
  // FUNCION 5: validarTexto(valor)
  // Arrow function para validar texto.
  // ------------------------------------------------------------
  const validarTexto = (valor) => valor.trim() !== '';

  // ------------------------------------------------------------
  // FUNCION 6: validarFormulario()
  // Valida todos los campos del formulario.
  // ------------------------------------------------------------
  function validarFormulario() {
    limpiarErrores();

    let esValido = true;

    const nombreTarea = inputTarea.value.trim();
    const descripcion = inputDescripcion.value.trim();
    const materia = inputMateria.value.trim();

    // Validar tarea
    if (!validarTexto(nombreTarea)) {
      errorTarea.textContent = 'Debes escribir el nombre de la tarea.';
      inputTarea.classList.add('campo-error');
      esValido = false;
    } else if (nombreTarea.length < 3) {
      errorTarea.textContent = 'La tarea debe tener al menos 3 caracteres.';
      inputTarea.classList.add('campo-error');
      esValido = false;
    } else {
      inputTarea.classList.add('campo-ok');
    }

    // Validar descripcion
    if (!validarTexto(descripcion)) {
      errorDescripcion.textContent = 'Debes escribir una descripcion.';
      inputDescripcion.classList.add('campo-error');
      esValido = false;
    } else if (descripcion.length < 5) {
      errorDescripcion.textContent = 'La descripcion es demasiado corta.';
      inputDescripcion.classList.add('campo-error');
      esValido = false;
    } else {
      inputDescripcion.classList.add('campo-ok');
    }

    // Validar materia
    if (!validarTexto(materia)) {
      errorMateria.textContent = 'Debes escribir la materia.';
      inputMateria.classList.add('campo-error');
      esValido = false;
    } else {
      inputMateria.classList.add('campo-ok');
    }

    // Validar categoria
    if (selectCategoria.value === '') {
      errorCategoria.textContent = 'Debes seleccionar una categoria.';
      selectCategoria.classList.add('campo-error');
      esValido = false;
    } else {
      selectCategoria.classList.add('campo-ok');
    }

    // Validar fecha
    if (inputFecha.value === '') {
      errorFecha.textContent = 'Debes seleccionar una fecha.';
      inputFecha.classList.add('campo-error');
      esValido = false;
    } else {
      inputFecha.classList.add('campo-ok');
    }

    // Validar hora
    if (inputHora.value === '') {
      errorHora.textContent = 'Debes seleccionar una hora.';
      inputHora.classList.add('campo-error');
      esValido = false;
    } else {
      inputHora.classList.add('campo-ok');
    }

    // Validar prioridad
    if (selectPrioridad.value === '') {
      errorPrioridad.textContent = 'Debes seleccionar una prioridad.';
      selectPrioridad.classList.add('campo-error');
      esValido = false;
    } else {
      selectPrioridad.classList.add('campo-ok');
    }

    return esValido;
  }

  // ------------------------------------------------------------
  // FUNCION 7: crearFilaHTML(tarea, numero)
  // Crea el HTML de cada fila.
  // ------------------------------------------------------------
  function crearFilaHTML(tarea, numero) {
    const clasePrioridad = obtenerClasePrioridad(tarea.prioridad);
    const claseEstado = obtenerClaseEstado(tarea.estado);

    return `
      <tr class="${tarea.estado === ESTADO_COMPLETADA ? 'fila-completada' : ''}">
        <td>${numero}</td>
        <td>${tarea.nombre}</td>
        <td>${tarea.descripcion}</td>
        <td>${tarea.materia}</td>
        <td>${tarea.categoria}</td>
        <td>${tarea.fecha}</td>
        <td>${tarea.hora}</td>
        <td><span class="${clasePrioridad}">${tarea.prioridad}</span></td>
        <td><span class="${claseEstado}">${tarea.estado}</span></td>
        <td class="acciones-tabla">
          <button class="btn-accion btn-completar" data-id="${tarea.id}">
            ${tarea.estado === ESTADO_COMPLETADA ? 'Desmarcar' : 'Completar'}
          </button>
          <button class="btn-accion btn-eliminar" data-id="${tarea.id}">
            Eliminar
          </button>
        </td>
      </tr>
    `;
  }

  // ------------------------------------------------------------
  // FUNCION 8: obtenerTareasFiltradas()
  // Filtra las tareas segun el filtro actual.
  // ------------------------------------------------------------
  function obtenerTareasFiltradas() {
    let tareasFiltradas = [];

    if (filtroActual === 'pendientes') {
      tareasFiltradas = tareas.filter(function (tarea) {
        return tarea.estado === ESTADO_PENDIENTE;
      });

    } else if (filtroActual === 'completadas') {
      tareasFiltradas = tareas.filter(function (tarea) {
        return tarea.estado === ESTADO_COMPLETADA;
      });

    } else if (filtroActual === 'altaPrioridad') {
      tareasFiltradas = tareas.filter(function (tarea) {
        return tarea.prioridad === 'Alta';
      });

    } else {
      tareasFiltradas = tareas;
    }

    return tareasFiltradas;
  }

  // ------------------------------------------------------------
  // FUNCION 9: renderizarTabla()
  // Dibuja la tabla.
  // ------------------------------------------------------------
  function renderizarTabla() {
    const tareasFiltradas = obtenerTareasFiltradas();

    if (tareasFiltradas.length === 0) {
      cuerpoTabla.innerHTML = '';
      $('#mensajeVacio').fadeIn(300);
      return;
    }

    $('#mensajeVacio').hide();

    cuerpoTabla.innerHTML = tareasFiltradas
      .map(function (tarea, i) {
        return crearFilaHTML(tarea, i + 1);
      })
      .join('');
  }

  // ------------------------------------------------------------
  // FUNCION 10: actualizarEstadisticas()
  // Actualiza contadores y barra de progreso.
  // ------------------------------------------------------------
  function actualizarEstadisticas() {
    const total = tareas.length;

    totalPendientes = tareas.filter(function (tarea) {
      return tarea.estado === ESTADO_PENDIENTE;
    }).length;

    totalCompletadas = tareas.filter(function (tarea) {
      return tarea.estado === ESTADO_COMPLETADA;
    }).length;

    const totalAltaPrioridad = tareas.filter(function (tarea) {
      return tarea.prioridad === 'Alta';
    }).length;

    const porcentaje = total > 0
      ? Math.round((totalCompletadas / total) * 100)
      : 0;

    statTotal.textContent = total;
    statPendientes.textContent = totalPendientes;
    statCompletadas.textContent = totalCompletadas;
    statAltaPrioridad.textContent = totalAltaPrioridad;

    barraProgreso.style.width = porcentaje + '%';
    textoProgreso.textContent = porcentaje + '% tareas completadas';
  }

  // ------------------------------------------------------------
  // FUNCION 11: limpiarFormularioCompleto()
  // Limpia el formulario.
  // ------------------------------------------------------------
  function limpiarFormularioCompleto() {
    formTarea.reset();
    limpiarErrores();
    inputTarea.focus();
  }

  // ------------------------------------------------------------
  // FUNCION 12: agregarTarea()
  // Agrega una nueva tarea.
  // ------------------------------------------------------------
  function agregarTarea() {
    if (!validarFormulario()) {
      return;
    }

    try {
      const nombre = inputTarea.value.trim();
      const descripcion = inputDescripcion.value.trim();
      const materia = inputMateria.value.trim();
      const categoria = selectCategoria.value;
      const fecha = inputFecha.value;
      const hora = inputHora.value;
      const prioridad = selectPrioridad.value;

      const nuevaTarea = {
        id: contadorId,
        nombre: nombre,
        descripcion: descripcion,
        materia: materia,
        categoria: categoria,
        fecha: fecha,
        hora: hora,
        prioridad: prioridad,
        estado: ESTADO_PENDIENTE
      };

      tareas.push(nuevaTarea);
      contadorId++;

      renderizarTabla();
      actualizarEstadisticas();
      limpiarFormularioCompleto();

      // Plugin SweetAlert2
      Swal.fire({
        icon: 'success',
        title: 'Tarea registrada',
        text: 'La tarea se agregó correctamente.',
        timer: 1600,
        showConfirmButton: false
      });

      // Animacion jQuery
      $('.tabla-contenedor').stop(true, true).hide().fadeIn(700);

      console.log('Tarea agregada:', nuevaTarea);

    } catch (error) {
      console.error('Ocurrio un error al agregar la tarea:', error);

      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudo registrar la tarea. Intenta nuevamente.'
      });
    }
  }

  // ------------------------------------------------------------
  // FUNCION 13: cambiarEstadoTarea(id)
  // Cambia el estado de una tarea.
  // ------------------------------------------------------------
  function cambiarEstadoTarea(id) {
    const tareaEncontrada = tareas.find(function (tarea) {
      return tarea.id === id;
    });

    if (!tareaEncontrada) {
      return;
    }

    if (tareaEncontrada.estado === ESTADO_PENDIENTE) {
      tareaEncontrada.estado = ESTADO_COMPLETADA;

      Swal.fire({
        icon: 'success',
        title: 'Tarea completada',
        text: 'Muy bien, marcaste una tarea como completada.',
        timer: 1500,
        showConfirmButton: false
      });

    } else {
      tareaEncontrada.estado = ESTADO_PENDIENTE;

      Swal.fire({
        icon: 'info',
        title: 'Tarea marcada como pendiente',
        timer: 1300,
        showConfirmButton: false
      });
    }

    renderizarTabla();
    actualizarEstadisticas();

    // Animacion jQuery al actualizar
    $('.tabla-contenedor').stop(true, true).hide().fadeIn(500);
  }

  // ------------------------------------------------------------
  // FUNCION 14: eliminarTarea(id)
  // Elimina una tarea del arreglo.
  // ------------------------------------------------------------
  function eliminarTarea(id) {
    Swal.fire({
      title: '¿Eliminar tarea?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
       confirmButtonColor: '#e89ab0',
      cancelButtonText: 'Cancelar'
    }).then(function (resultado) {
      if (resultado.isConfirmed) {
        tareas = tareas.filter(function (tarea) {
          return tarea.id !== id;
        });

        renderizarTabla();
        actualizarEstadisticas();

        Swal.fire({
          icon: 'success',
          title: 'Eliminada',
          text: 'La tarea fue eliminada correctamente.',
          timer: 1400,
          showConfirmButton: false
        });

        $('.tabla-contenedor').stop(true, true).hide().fadeIn(500);
      }
    });
  }

  // ============================================================
  // SECCION 5: REGISTRO DE EVENTOS
  // ============================================================

  // Submit del formulario
  $('#formTarea').on('submit', function (e) {
    e.preventDefault();
    agregarTarea();
  });

  // Boton limpiar
  $('#btnLimpiar').on('click', function () {
    limpiarFormularioCompleto();

    // Animacion jQuery al limpiar
    $('#formTarea').stop(true, true).slideUp(150).slideDown(150);

    console.log('Formulario limpiado.');
  });

  // Botones de filtro
  $('.btn-filtro').on('click', function () {
    $('.btn-filtro').removeClass('activo');
    $(this).addClass('activo');

    filtroActual = $(this).data('filtro');
    renderizarTabla();

    // Animacion de la tabla al filtrar
    $('.tabla-contenedor').stop(true, true).hide().fadeIn(500);
  });

  // Botones dinamicos de la tabla
  $('#cuerpoTabla').on('click', '.btn-completar, .btn-eliminar', function () {
    const idTarea = parseInt($(this).data('id'));

    if (isNaN(idTarea)) {
      return;
    }

    if ($(this).hasClass('btn-completar')) {
      cambiarEstadoTarea(idTarea);
    }

    if ($(this).hasClass('btn-eliminar')) {
      eliminarTarea(idTarea);
    }
  });

  // ============================================================
  // SECCION 6: ANIMACIONES INICIALES CON JQUERY
  // ============================================================
  $('.stat-card').hide().fadeIn(1000);
  $('.panel-formulario').hide().slideDown(900);
  $('.panel-datos').hide().fadeIn(1200);

  // ============================================================
  // SECCION 7: INICIALIZACION DEL SISTEMA
  // ============================================================
  mostrarFechaActual();
  renderizarTabla();
  actualizarEstadisticas();

});