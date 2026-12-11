const taskList = document.querySelector('.task-list');

// Submit a task when Enter is pressed.
function enterKey(event) {
    if (event.key == 'Enter') {
        addTodo();
    }
}

loadTodo();

// Restore saved tasks on startup.
function loadTodo() {
    const taskStorage = localStorage.getItem('taskStorage');
    if (taskStorage != null) {
        taskList.insertAdjacentHTML('beforeend', taskStorage)
        countPendingTasks();
    }
}

// Create and display a new task.
function addTodo() {
    const inputTodo = document.getElementById('inputTodo');
    console.log(inputTodo.value);
    if (inputTodo.value != '') {
        const element = `
    <div class="task">
        <button onclick="checkBtn(this)" class="check-btn">
            <i class="bx bx-check"></i>
        </button>
        <span onclick="checkBtn(this)" >${inputTodo.value}</span>
        <button onclick="deleteBtn(this)" class="delete-btn">
            <i class="bx bx-trash"></i>
        </button>
    </div>
    `

        taskList.insertAdjacentHTML('afterbegin', element)

        saveTodo();
        countPendingTasks();
        inputTodo.value = '';

    } else {
        alert('please enter a task!!🤬😤')
    }

}

// Update a task's completion or remove it.
function checkBtn(element) {
    const task = element.parentElement;

    task.classList.toggle('true');
    saveTodo();
    countPendingTasks();
}

function deleteBtn(element) {
    const task = element.parentElement;

    if (confirm('Delete this task?')) {
        task.remove();
        saveTodo();
        countPendingTasks();
    }
}

// Update the pending task count.
function countPendingTasks() {
    const pendingCount = document.getElementById('countPendingTasks');
    const checkedCount = document.getElementById('countCheckedTasks');
    const clearCheckedButton = document.getElementById('clearCheckedButton');
    const checkedTasks = document.querySelectorAll('.task.true').length;

    pendingCount.textContent = document.querySelectorAll('.task:not(.true)').length;
    checkedCount.textContent = checkedTasks;
    clearCheckedButton.disabled = checkedTasks === 0;
}

function clearChecked() {
    taskList.querySelectorAll('.task.true').forEach(task => task.remove());
    saveTodo();
    countPendingTasks();
}

function clearAll() {
    if (confirm('Clear all tasks?')) {
        taskList.innerHTML = '';
        saveTodo();
        countPendingTasks();
    }
}
function saveTodo() {
    // Save the todo list to local storage
    localStorage.setItem('taskStorage', taskList.innerHTML);
}