const BASE_URL = '/tasks';
let allTasks = []; // Stores all tasks in memory for instant filtering

// 1. Fetch all tasks from the backend and store them
function loadTasks() {
    fetch(BASE_URL + '/all')
        .then(res => res.json())
        .then(tasks => {
            allTasks = tasks;
            renderTable(allTasks);
        })
        .catch(err => console.error('Error loading tasks:', err));
}

// 2. Render tasks into the HTML table
function renderTable(tasks) {
    const list = document.getElementById('taskList');
    list.innerHTML = '';
    tasks.forEach(task => {
        list.innerHTML += '<tr>' +
            '<td>' + task.id + '</td>' +
            '<td>' + (task.title || '') + '</td>' +
            '<td>' + (task.description || '') + '</td>' +
            '<td>' + (task.assignedTo || '') + '</td>' +
            '<td>' + (task.priority || '') + '</td>' +
            '<td>' + (task.status || '') + '</td>' +
            '<td>' + (task.category || '') + '</td>' +
            '<td>' + (task.localDate || '') + '</td>' +
            '<td>' +
            '<button class="edit-btn" onclick=\'editTask(' + JSON.stringify(task) + ')\'>Edit</button>' +
            '<button class="delete-btn" onclick="deleteTask(' + task.id + ')">Delete</button>' +
            '</td>' +
            '</tr>';
    });
}

// 3. Filter tasks immediately when typing or changing dropdown selections
function filterTasks() {
    const searchText = document.getElementById('searchInput').value.toLowerCase();
    const priorityVal = document.getElementById('filterPriority').value;
    const statusVal = document.getElementById('filterStatus').value;

    const filtered = allTasks.filter(task => {
        const matchesText = (task.title && task.title.toLowerCase().includes(searchText)) ||
            (task.assignedTo && task.assignedTo.toLowerCase().includes(searchText)) ||
            (task.category && task.category.toLowerCase().includes(searchText));
        const matchesPriority = priorityVal === '' || (task.priority && task.priority.toUpperCase() === priorityVal);
        const matchesStatus = statusVal === '' || (task.status && task.status.toUpperCase() === statusVal);

        return matchesText && matchesPriority && matchesStatus;
    });

    renderTable(filtered);
}

// 4. Create (POST) or Update (PUT) a task
function saveTask() {
    const id = document.getElementById('taskId').value;
    const taskData = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        assignedTo: document.getElementById('assignedTo').value,
        priority: document.getElementById('priority').value,
        status: document.getElementById('status').value,
        category: document.getElementById('category').value,
        localDate: document.getElementById('dueDate').value
    };

    const url = id ? BASE_URL + '/' + id : BASE_URL;
    const method = id ? 'PUT' : 'POST';

    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
    })
        .then(res => {
            if (res.ok) {
                resetForm();
                loadTasks();
            } else {
                alert('Error saving task.');
            }
        });
}

// 5. Fill the form with existing task details when Edit is clicked
function editTask(task) {
    document.getElementById('taskId').value = task.id;
    document.getElementById('title').value = task.title || '';
    document.getElementById('description').value = task.description || '';
    document.getElementById('assignedTo').value = task.assignedTo || '';
    document.getElementById('priority').value = task.priority || 'MEDIUM';
    document.getElementById('status').value = task.status || 'PENDING';
    document.getElementById('category').value = task.category || '';
    document.getElementById('dueDate').value = task.localDate || '';
    document.getElementById('saveBtn').innerText = 'Update Task';
}

// 6. Delete a task
function deleteTask(id) {
    fetch(BASE_URL + '/' + id, { method: 'DELETE' })
        .then(() => loadTasks());
}

// 7. Reset form inputs
function resetForm() {
    document.getElementById('taskId').value = '';
    document.getElementById('title').value = '';
    document.getElementById('description').value = '';
    document.getElementById('assignedTo').value = '';
    document.getElementById('category').value = '';
    document.getElementById('dueDate').value = '';
    document.getElementById('saveBtn').innerText = 'Add Task';
}

// Load tasks automatically when the page opens
loadTasks();