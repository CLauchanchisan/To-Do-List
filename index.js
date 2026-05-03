const card = document.getElementById('input-container');
const input = document.getElementById('task-input');
const button = document.getElementById('add-task-button');
const list = document.getElementById('task-list');

//Json
let tasks = [];

// función para crear elementos de la lista y agregar eventos a los botones.
function CreateEventListener(tarea) {
        const listItem = document.createElement('li');
        const listText = document.createElement('span');
        const listButton = document.createElement('button');

        listText.textContent = tarea.text; 
        listButton.textContent = 'hecho';

        if (tarea.estaHecho === true) {
            listText.style.textDecoration = 'line-through';
            listText.style.color = 'gray';
            listButton.textContent = '¡Listo!';
        } else {
         listButton.textContent = 'hecho';
        }

       listButton.addEventListener('click', function() {
        if(listButton.textContent === 'hecho'){
                listText.style.textDecoration = 'line-through';
                listText.style.color = 'gray';
                listButton.textContent = '¡Listo!';
                //Json
                tarea.estaHecho = true;
                localStorage.setItem('tasks', JSON.stringify(tasks));
            }
            else {
                listText.style.textDecoration = 'none';
                listText.style.color = 'black';
                listButton.textContent = 'hecho';
                //Json
                tarea.estaHecho = false;
                localStorage.setItem('tasks', JSON.stringify(tasks));
            }
    });
   
    listItem.appendChild(listText);
    listItem.appendChild(listButton);
    list.appendChild(listItem);
}

//  función para agregar tareas a la lista y manejar el estado de la interfaz.
function getInputValue() {
    const textUser = input.value;
    if (textUser !== '') {
        //Json
        const newTask = ({text: textUser, estaHecho: false});
        tasks.push(newTask);
        localStorage.setItem('tasks', JSON.stringify(tasks));

        CreateEventListener(newTask);
        input.value = '';
    }
    else {
        alert('Por favor, ingresa una tarea.');
    }
}

const storedTasks = localStorage.getItem('tasks');
console.log(storedTasks);

// Recuperar las tareas almacenadas en localStorage y mostrarlas en la interfaz.
const tasksRecuperadas = JSON.parse(storedTasks);
if (tasksRecuperadas) {
    tasks = tasksRecuperadas;
}
tasks.forEach(function(tareaIndividual) {
    CreateEventListener(tareaIndividual);
});


button.addEventListener('click', getInputValue);


