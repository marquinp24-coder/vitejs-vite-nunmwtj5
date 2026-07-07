let i = 0;
const listaDeTareas = [];

while (i === 0) {
    const mensajeMenu = 
        "========================================\n" +
        "1. Anotar una nueva tarea\n" +
        "2. Ver la lista de tareas\n" +
        "3. Reiniciar lista\n" +
        "4. Regresar al menú\n" +
        "5. Salir de la aplicación\n" +
        "========================================\n" +
        "Seleccione una opción (1-5):";

    const opcion = prompt(mensajeMenu);

    if (opcion === null) {
        i = 1;
        break;
    }

    switch (opcion.trim()) {
        case '1':
            const nuevaTarea = prompt("Escribe la tarea que vas a hacer:");
            if (nuevaTarea) {
                listaDeTareas.push(nuevaTarea);
                alert("Tarea guardada.");
            }
            break;

        case '2':
            if (listaDeTareas.length === 0) {
                alert("No hay tareas registradas.");
            } else {
                let listaTexto = "--- LISTA DE TAREAS ---\n";
                for (let posicion = 0; posicion < listaDeTareas.length; posicion++) {
                    listaTexto += (posicion + 1) + ". [ ] " + listaDeTareas[posicion] + "\n";
                }
                alert(listaTexto);
            }
            break;

        case '3':
            listaDeTareas.length = 0;
            alert("Lista reiniciada correctamente.");
            break;

        case '4':
            alert("Regresando al menú principal...");
            break;

        case '5':
            alert("Aplicación finalizada.");
            i = 1; 
            break;

        default:
            alert("Opción inválida.");
            break;
    }
}