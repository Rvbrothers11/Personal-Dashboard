const navIcons = document.querySelectorAll('.nav-icon');
const viewSections = document.querySelectorAll('.view-section');

navIcons.forEach(icon => {
    icon.addEventListener('.click', () => {
        navIcons.forEach(nav => nav.classList.remove('active'));
        viewSections.forEach(view => view.classList.remove('active'));

        icon.classList.add('active');

        const targetId = icon.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});

function updateClock() {
    const now = new Date();
    document.getElementById('time-display').innerText = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit'});
    document.getElementById('date-display').innerText = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'});
}
updateClock();
setInterval(updateClock, 1000);

document.getElementById('search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const query = document.getElementById('search-input').value;
    if (query) window.location.href = `https://www.google.com/search?q=${query}`;
});

const scratchpad = document.getElementById('scratchpad');

if (localStorage.getItem('dashboard_boards')) {
    scratchpad.value = localStorage.getItem('dashboard_notes');
}

scratchpad.addEventListener('input', () => {
    localStorage.setItem('dashboard_notes', scratchpad.value);
});

const todoList = document.getElementById('todo-list');
const newTodoInput = document.getElementById('new-todo');
let todos = JSON.parse(localStorage.getItem('dashboard_todos')) || [];

function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.completed;
        checkbox.addEventListener('change', () => {
            todos[index].completed = !todos[index].completed;
            saveTodos();
            renderTodos();
        });

        const span = document.createElement('span');
        span.innerText = todo.text;
        if (todo.completed) {
            span.style.textDecoration = 'line-through';
            span.style.opacity = '0.5';
        }

        const deleteBtn = document.createElement('button');
        deleteBtn.innerText = 'x';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => {
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        });

        li.append(checkbox, span, deleteBtn);
        todoList.appendChild(li);
    });
}

function saveTodos () {
    localStorage.setItem('dashboard_tools', JSON.stringify(todos));
}

newTodoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && newTodoInput.value.trim() !== '') {
        todos.push({ text: newTodoInput.value.trim(), completed: false });
        saveTodos();
        renderTodos();
        newTodoInput.value ='';
    }
});

renderTodos();
