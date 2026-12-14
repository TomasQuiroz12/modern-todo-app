import { crossTask } from "./crossOut-task.js";

const addTaskBtn = document.querySelector('.add-task-btn');
const taskMenu = document.querySelector('.task-menu-container');
const overlay = document.querySelector('.overlay');
const closeMenuBtn = document.querySelector('.close-btn');
const priorityBtns = document.querySelectorAll('.priority-pill');

// FORM
const form = document.querySelector('.task-form');

const taskContainer = document.querySelector('.todo-tasks-container');
const emptyText = document.querySelector('.empty');

// Array de tasks
const tasksArray = [];
window.tasksArray = tasksArray; // TEMPORAL ENTORNO DE DESARROLLO, BORRAR UNA VEZ FINALIZADO

startEvents();

function startEvents(){
    addTaskBtn.addEventListener('click', () => {
        openMenu();
    });
    
    overlay.addEventListener('click', () => {
        closeMenu();
    });
    
    closeMenuBtn.addEventListener('click', () => {
        closeMenu();
    });
    
    priorityBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            selectPriority(e.currentTarget);
        });
    });

    form.addEventListener('submit', (e) => { // Al hacer clic en submit, lee los datos, crea la task y la agrega al DOM.
        e.preventDefault();
        const newTask = getFormData(e.currentTarget);
        emptyText.classList.add('active');

        const taskCard = createTask(newTask);
        taskContainer.appendChild(taskCard);
        tasksArray.push(newTask);
    });
}

function createTask(task){
    // Contenedor de la tarea
    const todoTask = document.createElement('div');
    todoTask.classList.add('todo-task');

    const todoLeft = document.createElement('div');
    todoLeft.classList.add('todo-left');
    todoTask.appendChild(todoLeft);

    const todoBtn = document.createElement('button');
    todoBtn.classList.add('todo-btn');
    todoTask.appendChild(todoBtn);

    todoBtn.addEventListener('click', (e) => {
        crossTask(e.currentTarget);
    });

    const todoBtnDiv = document.createElement('div');
    todoBtnDiv.classList.add('todo-btn-div');
    todoBtn.appendChild(todoBtnDiv);

    const todoBar = document.createElement('div');
    todoBar.classList.add('todo-bar');

    if(task.priority === "low"){
        todoBar.classList.add('green');
    }else if(task.priority === "med"){
        todoBar.classList.add('yellow');
    }else{
        todoBar.classList.add('red');
    }

    todoLeft.appendChild(todoBar);

    const todoText = document.createElement('div');
    todoText.classList.add('todo-text');
    todoLeft.appendChild(todoText);

    const todoTitle = document.createElement('h3');
    todoTitle.classList.add('task-text');
    todoText.appendChild(todoTitle);

    todoTitle.textContent = task.title;

    const todoDesc = document.createElement('p');
    todoDesc.classList.add('task-desc');
    todoText.appendChild(todoDesc);

    todoDesc.textContent = task.description;

    return todoTask;
}

// console.log(newTask);

// Functions

function openMenu(){
    taskMenu.classList.add('active');
    overlay.classList.add('active');
}

function closeMenu(){
    taskMenu.classList.remove('active');
    overlay.classList.remove('active');
}

function selectPriority(target){
    // Elimina todas las clases "active" que tengan
    priorityBtns.forEach((btn) => {
        btn.classList.remove('active');
    });
    
    // Activa el botón seleccionado
    target.classList.add('active');
}

function getFormData(target){ // Obtiene los datos ingresados por el usuario en el form donde se crea una nueva tarea.
    const formData = new FormData(target);
    
    const title = formData.get('title');
    const description = formData.get('subtitle');
    const activePriorityBtn = target.querySelector('.priority-pill.active');
    let selectedPriority;
    
    if(activePriorityBtn.dataset.priority === "low"){
        selectedPriority = "low";
    }else if(activePriorityBtn.dataset.priority === "med"){
        selectedPriority = "med";
    }else{
        selectedPriority = "high";
    }

    // VERIFICAR ID ---

    // ----------------
    
    const taskCreated = {
        title: title,
        description: description,
        priority: selectedPriority,
        completed: false,
        id: generateID(),
    }

    target.reset();
    closeMenu();

    return taskCreated;
    
}

function generateID(){
    let lastElement;
    let id;

    if(tasksArray.length === 0){
        id = 1;
    }else{
        lastElement = tasksArray[tasksArray.length - 1];
        id = lastElement.id + 1;
    }

    return id;
}