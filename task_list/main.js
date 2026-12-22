
const tasksList = document.getElementById('tasksList');
const createButton = document.getElementById('createButton');
const taskCard = document.getElementById('taskCard');
const taskForm = document.getElementById('taskForm');
const cancelButton = document.getElementById('cancelButton');

const taskId = document.getElementById('taskId');
const taskTitle = document.getElementById('taskTitle');
const taskDescription = document.getElementById('taskDescription');
const taskPriority = document.getElementById('taskPriority');

let tasks = [
    {
        id: 1,
        title: 'Задача 1',
        description: 'Описание первой задачи',
        priority: true,
        completed: false
    },
    {
        id: 2,
        title: 'Задача 2',
        description: 'Описание второй задачи',
        priority: true,
        completed: true
    },
    {
        id: 3,
        title: 'Задача 4',
        description: 'Описание задачи',
        priority: false,
        completed: false
    },
    {
        id: 4,
        title: 'Задача 8',
        description: 'Описание задачи',
        priority: false,
        completed: true
    },
    {
        id: 5,
        title: 'Задача 9',
        description: 'Описание задачи',
        priority: false,
        completed: true
    },
    {
        id: 6,
        title: 'Задача 10',
        description: 'Описание задачи',
        priority: true,
        completed: false
    }
];

function renderTasks() {
    tasksList.innerHTML = '';

    tasks.forEach(function(task) {
        const taskElement = document.createElement('div');
        taskElement.classList.add('task-item');

        if (task.completed) {
            taskElement.classList.add('completed');
        }

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.classList.add('task-checkbox');
        checkbox.dataset.id = task.id;

        const priority = document.createElement('span');
        priority.classList.add('task-priority');

        if (task.priority) {
            priority.textContent = 'ϟ';
        }

        const title = document.createElement('span');
        title.classList.add('task-title');
        title.textContent = task.title;

        const actions = document.createElement('div');
        actions.classList.add('task-actions');

        const editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.textContent = '✎';
        editButton.classList.add('edit-button');
        editButton.dataset.id = task.id;

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.textContent = '▤';
        deleteButton.classList.add('delete-button');
        deleteButton.dataset.id = task.id;

        actions.append(editButton, deleteButton);

        taskElement.append(
            checkbox,
            priority,
            title,
            actions
        );

        tasksList.append(taskElement);
    });
}

function openCard() {
    taskCard.classList.remove('hidden');
}

function closeCard() {
    taskCard.classList.add('hidden');
    taskForm.reset();
    taskId.value = '';
}

function createTask() {
    taskForm.reset();
    taskId.value = '';
    openCard();
    taskTitle.focus();
}

function editTask(id) {
    const task = tasks.find(function(item) {
        return item.id === id;
    });

    if (!task) {
        return;
    }

    taskId.value = task.id;
    taskTitle.value = task.title;
    taskDescription.value = task.description;
    taskPriority.checked = task.priority;

    openCard();
}

createButton.addEventListener('click', createTask);

cancelButton.addEventListener('click', closeCard);

taskForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const id = Number(taskId.value);

    const taskData = {
        title: taskTitle.value.trim(),
        description: taskDescription.value.trim(),
        priority: taskPriority.checked
    };

    if (taskData.title === '') {
        return;
    }

    if (id) {
        const task = tasks.find(function(item) {
            return item.id === id;
        });

        if (task) {
            task.title = taskData.title;
            task.description = taskData.description;
            task.priority = taskData.priority;
        }
    } else {
        const newTask = {
            id: Date.now(),
            title: taskData.title,
            description: taskData.description,
            priority: taskData.priority,
            completed: false
        };

        tasks.push(newTask);
    }

    renderTasks();
    closeCard();
});

tasksList.addEventListener('click', function(event) {
    const id = Number(event.target.dataset.id);

    if (event.target.classList.contains('edit-button')) {
        editTask(id);
    }

    if (event.target.classList.contains('delete-button')) {
        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });

        renderTasks();
    }
});

tasksList.addEventListener('change', function(event) {
    if (event.target.classList.contains('task-checkbox')) {
        const id = Number(event.target.dataset.id);

        const task = tasks.find(function(item) {
            return item.id === id;
        });

        if (task) {
            task.completed = event.target.checked;
            renderTasks();
        }
    }
});

renderTasks();
