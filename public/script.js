const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const allBtn = document.getElementById('all-btn');
const pendingBtn = document.getElementById('pending-btn');
const completedBtn = document.getElementById('completed-btn');

let tasks = [];
let currentFilter = 'all';

function renderTasks() {
  taskList.innerHTML = '';
  let filteredTasks = tasks;
  if (currentFilter === 'pending') {
    filteredTasks = tasks.filter(task => task.completed);  // Bug: shows completed instead of pending
  } else if (currentFilter === 'completed') {
    filteredTasks = tasks.filter(task => !task.completed);  // Bug: shows pending instead of completed
  }
  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task';
    if (task.completed) li.classList.add('completed');
    li.innerHTML = `
      <input type="checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}">
      <span>${task.text}</span>
      <button data-id="${task.id}">Delete</button>
    `;
    taskList.appendChild(li);
  });
}

taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (text) {
    const response = await fetch('/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    const task = await response.json();
    tasks.push(task);
    taskInput.value = '';
    renderTasks();
  }
});

taskList.addEventListener('click', async (e) => {
  if (e.target.type === 'checkbox') {
    const id = parseInt(e.target.dataset.id);
    const task = tasks.find(t => t.id === id);
    task.completed = e.target.checked;
    await fetch(`/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: task.completed })
    });
    renderTasks();
  } else if (e.target.tagName === 'BUTTON') {
    const id = parseInt(e.target.dataset.id);
    await fetch(`/tasks/${id}`, { method: 'DELETE' });
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
  }
});

allBtn.addEventListener('click', () => { currentFilter = 'all'; renderTasks(); });
pendingBtn.addEventListener('click', () => { currentFilter = 'pending'; renderTasks(); });
completedBtn.addEventListener('click', () => { currentFilter = 'completed'; renderTasks(); });

async function loadTasks() {
  const response = await fetch('/tasks');
  tasks = await response.json();
  renderTasks();
}

loadTasks();