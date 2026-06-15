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

const topLinksContainer = document.getElementById('top-links-container');

const defaultLinks = [
    { name: 'Gmail', url: 'https://gmail.com'},
    { name: 'WhatsApp', url: 'https://web.whatsapp.com'},
    { name: 'GitHub', url: 'https://github.com'},
    { name: 'ChatGPT', url: 'https://chat.openai.com'}
];

let customLinks = JSON.parse(localStorage.getItem('dashboard_links')) || defaultLinks;

function renderLinks() {
    topLinksContainer.innerHTML = '';

    customLinks.forEach((link, index) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'link-wrapper';

        const a = document.createElement('a');
        a.href = link.url;
        a.innerText = link.name;

        const delBtn = document.createElement('button');
        delBtn.className = 'delete-link-btn';
        delBtn.innerText = '×';
        delBtn.addEventListener('click', (e) => {
            e.preventDefault();
            customLinks.splice(index, 1);
            saveLinks();
            renderLinks();
        });

        wrapper.appendChild(a);
        wrapper.appendChild(delBtn);
        topLinksContainer.appendChild(wrapper);
    });

    if (customLinks.length < 8) {
        const addBtn = document.createElement('button');
        addBtn.className = 'add-link-btn';
        addBtn.innerText = '+add';  

        addBtn.addEventListener('click', () => {
            const name = prompt("Enter the website name (e.g., YouTube: )");
            if (!name) return;

            let url = prompt("Enter the full URL (e.g., https://youtube.com):");
            if (!url) return;

            if (!url.startsWith('http')) {
                url = 'https://' + url;
            }

            customLinks.push({ name: name, url: url});
            saveLinks();
            renderLinks();
        });

        topLinksContainer.appendChild(addBtn);
    }
}

function saveLinks() {
    localStorage.setItem('dashboard_links', JSON.stringify(customLinks));
}

renderLinks();  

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
    localStorage.setItem('dashboard_todos', JSON.stringify(todos));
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
const swMainDisplay = document.getElementById('sw-main');
const swMsDisplay = document.getElementById('sw-ms');
const lapList = document.getElementById('lap-list');
const startStopBtn = document.getElementById('sw-start-stop');

function updateStopwatchDisplay() {
    let totalSecs = Math.floor(swHundredths / 100);
    let hrs = Math.floor(totalSecs / 3600).toString().padStart(2, '0');
    let mins = Math.floor((totalSecs % 3600) / 60).toString().padStart(2, '0');
    let secs = (totalSecs % 60).toString().padStart(2, '0');

    let ms = ((swHundredths % 100) * 10).toString().padStart(3, 10);

    swMainDisplay.innerText = `${hrs}:${mins}:${secs}`;
    swMsDisplay.innerText = `:${ms}`;
}

startStopBtn.addEventListener('click', () => {
    if (!swTimer) {
        swTimer = setInterval(() => {
            swHundredths++;
            updateStopwatchDisplay();
        }, 10);
    } else {
        clearInterval(swTimer);
        swTimer = null;
    }
});

document.getElementById('sw-lap').addEventListener('click', () => {
    if (swHundredths === 0) return;
    const li = document.createElement('li');
    li.innerHTML = `${swMainDisplay.innerText}<span style="font-size: 0.7em; color: #64748b;">${swMsDisplay.innerText}</span>`;
    lapList.prepend(li);
});

document.getElementById('sw-reset').addEventListener('click', () => {
    clearInterval(swTimer);
    swTimer = null;
    swHundredths = 0;
    updateStopwatchDisplay();
    lapList.innerHTML = '';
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
        breatheCircle.style.transform = "transition 0.5s ease";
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

    breathTimeout1 = setTimeout(() => {
        if (!breathingActive) return;

        breatheText.innerText = "Hold...";

        breathTimeout2 = setTimeout(() =>{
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