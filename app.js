document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let currentFilter = 'all'; // 'all', 'active', 'completed'

    // --- DOM Elements ---
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    const taskTemplate = document.getElementById('task-template');
    const taskCounter = document.getElementById('task-counter');
    const clearCompletedBtn = document.getElementById('clear-completed');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // --- Initial Render ---
    renderTasks();

    // --- Event Listeners ---

    // 1. Create (Add new task)
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text !== '') {
            addTask(text);
            todoInput.value = '';
        }
    });

    // 2. Event Delegation for Update (Complete/Edit) & Delete
    todoList.addEventListener('click', (e) => {
        const item = e.target.closest('.todo-item');
        if (!item) return;

        const id = Number(item.dataset.id);

        // Delete Task
        if (e.target.closest('.delete-btn')) {
            deleteTask(id);
        }
        
        // Toggle Complete
        else if (e.target.closest('.task-checkbox')) {
            toggleTaskStatus(id);
        }

        // Edit Task (Double click or click edit button)
        else if (e.target.closest('.edit-btn') || e.target.classList.contains('task-text')) {
            enableEditMode(item, id);
        }
    });

    // 3. Clear Completed
    clearCompletedBtn.addEventListener('click', () => {
        tasks = tasks.filter(task => !task.completed);
        saveAndRender();
    });

    // 4. Filtering
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Apply filter
            currentFilter = btn.dataset.filter;
            renderTasks();
        });
    });

    // --- Core Functions (CRUD) ---

    function addTask(text) {
        const newTask = {
            id: Date.now(),
            text: text,
            completed: false
        };
        tasks.push(newTask);
        saveAndRender();
    }

    function deleteTask(id) {
        tasks = tasks.filter(task => task.id !== id);
        saveAndRender();
    }

    function toggleTaskStatus(id) {
        tasks = tasks.map(task => {
            if (task.id === id) {
                return { ...task, completed: !task.completed };
            }
            return task;
        });
        saveAndRender();
    }

    function updateTaskText(id, newText) {
        if (newText.trim() === '') {
            deleteTask(id); // Delete if empty
            return;
        }
        tasks = tasks.map(task => {
            if (task.id === id) {
                return { ...task, text: newText.trim() };
            }
            return task;
        });
        saveAndRender();
    }

    // --- UI/DOM Manipulation ---

    function enableEditMode(item, id) {
        const taskTextSpan = item.querySelector('.task-text');
        const currentText = taskTextSpan.textContent;
        
        // Create input element
        const input = document.createElement('input');
        input.type = 'text';
        input.value = currentText;
        input.className = 'task-edit-input';
        
        // Replace span with input
        taskTextSpan.replaceWith(input);
        input.focus();

        // Save on enter or blur
        const saveEdit = () => {
            updateTaskText(id, input.value);
        };

        input.addEventListener('blur', saveEdit);
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                input.removeEventListener('blur', saveEdit); // prevent double save
                saveEdit();
            }
        });
    }

    function renderTasks() {
        // 1. Filter the tasks array based on currentFilter
        let filteredTasks = tasks;
        if (currentFilter === 'active') {
            filteredTasks = tasks.filter(task => !task.completed);
        } else if (currentFilter === 'completed') {
            filteredTasks = tasks.filter(task => task.completed);
        }

        // 2. Clear current list
        todoList.innerHTML = '';

        // 3. Render filtered tasks using template
        filteredTasks.forEach(task => {
            const clone = taskTemplate.content.cloneNode(true);
            const li = clone.querySelector('li');
            
            li.dataset.id = task.id;
            if (task.completed) li.classList.add('completed');
            
            clone.querySelector('.task-text').textContent = task.text;
            clone.querySelector('.task-checkbox').checked = task.completed;
            
            todoList.appendChild(clone);
        });

        // 4. Update stats
        updateStats();
    }

    function updateStats() {
        const activeCount = tasks.filter(t => !t.completed).length;
        taskCounter.textContent = `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`;
        
        // Show/hide clear completed button based on whether there are any completed tasks
        const hasCompleted = tasks.some(t => t.completed);
        clearCompletedBtn.style.display = hasCompleted ? 'block' : 'none';
    }

    // --- Data Persistence ---
    function saveAndRender() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }
});
