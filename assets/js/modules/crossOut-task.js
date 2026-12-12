const btns = document.querySelectorAll('.todo-btn');

startEvents();

function startEvents(){
    btns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            crossTask(e.currentTarget);
        })
    });
}

export function crossTask(target){
    const taskCard = target.closest('.todo-task');
    const taskTitle = taskCard.querySelector('.task-text');
    const btnDiv = taskCard.querySelector('.todo-btn-div');
    const priorityBar = taskCard.querySelector('.todo-bar');

    target.classList.toggle('active');
    btnDiv.classList.toggle('active');

    taskTitle.classList.toggle('active');
}