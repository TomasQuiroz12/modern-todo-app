import { createTask } from "./create-task";

const addTaskBtn = document.querySelector('.add-task-btn');
const taskMenu = document.querySelector('.task-menu-container');
const overlay = document.querySelector('.overlay');
const closeMenuBtn = document.querySelector('.close-btn');
const priorityBtns = document.querySelectorAll('.priority-pill');

// TASKS ARRAY
const allTasks = [];

// FORM
const form = document.querySelector('.task-form');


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

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const newTask = getFormData(e.currentTarget);
        allTasks.push(newTask);

        
    });
}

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

function getFormData(target){
    // Crear un objeto con datos del form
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
    
    const taskCreated = {
        title: title,
        description: description,
        priority: selectedPriority,
    }

    target.reset();

    return taskCreated;
    
}