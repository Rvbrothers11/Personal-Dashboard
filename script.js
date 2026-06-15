const navIcons = document.querySelectorAll('.nav-icon');
const viewSections = document.querySelectorAll('.view-section');

navIcons.forEach(icon => {
    icon.addEventListener('click', () => {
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

if (localStorage.getItem('dashboard_notes')) {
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

const pwdLengthSlider = document.getElementById('password-length');
const pwdLengthVal = document.getElementById('length-val');
const generateBtn = document.getElementById('generate-btn');
const pwdDisplay = document.getElementById('password-display');
const symbolsCheckbox =  document.getElementById('include-symbols');

pwdLengthSlider.addEventListener('input', () => {
    pwdLengthVal.innerText = pwdLengthSlider.value;
});

generateBtn.addEventListener('click', () => {
    const length = pwdLengthSlider.value;
    const includeSymbols = symbolsCheckbox.checked;

    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+=-`~{}[]|/?,.<>;':";

    let password = "";
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    pwdDisplay.innerText = password;
    navigator.clipboard.writeText(password);

    const originalText = generateBtn.innerText;
    generateBtn.innerText = "copied";
    setTimeout(() => generateBtn.innerText = originalText, 1500);
});

let swTimer = null;
let swHundredths = 0;
const swDisplay = document.getElementById('stopwatch-display');

function updateStopwatchDisplay() {
    let mins = Math.floor(swHundredths / 6000).toString().padStart(2, '0');
    let secs = Math.floor((swHundredths % 6000) / 1000).toString().padStart(2, '0');
    let hund = (swHundredths % 100).toString().padStart(2, '0');
    swDisplay.innerText = `${mins}:${secs}.${hund}`;
}

document.getElementById('sw-start').addEventListener('click', () => {
    if (!swTimer) {
        swTimer = setInterval(() => {
            swHundredths++;
            updateStopwatchDisplay();
        }, 10);
    }
});

document.getElementById('sw-pause').addEventListener('click', () => {
    clearInterval(swTimer);
    swTimer = null;
});

document.getElementById('sw-reset').addEventListener('click', () => {
    clearInterval(swTimer);
    swTimer = null;
    swHundredths = 0;
    updateStopwatchDisplay();
});

const breatheBtn = document.getElementById('breathe-btn');
const breatheCircle = document.getElementById('breathing-circle');
const breatheText = document.getElementById('breathing-text');
let breathingActive = false;
let breathTimeout1, breathTimeout2, breathTimeout3;

breatheBtn.addEventListener('click', () => {
    if (breathingActive) {
        breathingActive = false;
        breatheBtn.innerText = "Start 4-7-8 Breathing";
        breatheText.innerText = "Ready";
        breatheCircle.style.transform = "scale(1)";
        breatheCircle.style.transform = "transform 0.5s ease";
        clearTimeout(breathTimeout1);
        clearTimeout(breathTimeout2);
        clearTimeout(breathTimeout3);
        return;
    }

    breathingActive = true;
    breatheBtn.innerText = "Stop Exercise";
    runBreathingCycle();
});

function runBreathingCycle () {
    if (!breathingActive) return;

    breatheText.innerText = "Inhale...";
    breatheCircle.style.transition = "transform 4s ease-in-out";
    breatheCircle.style.transform = "scale(1.8)";

    breatheTimeout1 = setTimeout(() => {
        if (!breathingActive) return;

        breatheText.innerText = "Hold...";

        breatheTimeout2 = setTimeout(() =>{
            if (!breathingActive) return;

            breatheText.innerText = "Exhale...";
            breatheCircle.style.transition = "transform 8s ease-in-out";
            breatheCircle.style.transform = "scale(1)";

            breathTimeout3 = setTimeout(() => {
                if (!breathingActive) return;
                runBreathingCycle();
            }, 8000);
        }, 7000);
    }, 4000);
}