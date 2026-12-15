
function agregarTarea() {

    const input = document.getElementById("tarea");
    const lista = document.getElementById("lista");

    if (input.value.trim() === "") {
        alert("Escribe una tarea");
        return;
    }

    const nuevaTarea = document.createElement("li");

    nuevaTarea.textContent = input.value;

    // Crear botón para eliminar
    const botonEliminar = document.createElement("button");

    botonEliminar.textContent = "Eliminar";

    // Añadir funcionalidad al botón
    botonEliminar.onclick = function() {
        nuevaTarea.remove();
    };

    // Añadir botón a la tarea
    nuevaTarea.appendChild(botonEliminar);

    lista.appendChild(nuevaTarea);

    input.value = "";
}

