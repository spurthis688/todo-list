let input = document.getElementById('taskInput');
let addBtn = document.getElementById('addBtn');
let taskList = document.getElementById('taskList');
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach(task => {
    let item = document.createElement('div');
    item.className = 'todo';
    item.innerHTML = `
      <span class="task" contenteditable="false">${task.text}</span>
      <button class="edit">Edit</button>
      <button class="delete">X</button>
    `;

    // Edit functionality
    item.querySelector('.edit').addEventListener('click', () => {
      let textEl = item.querySelector('.task');
      if (textEl.isContentEditable) {
        textEl.contentEditable = "false";
        task.text = textEl.innerText.trim();
        localStorage.setItem('tasks', JSON.stringify(tasks));
        item.querySelector('.edit').innerText = "Edit";
      } else {
        textEl.contentEditable = "true";
        textEl.focus();
        item.querySelector('.edit').innerText = "Save";
      }
    });

    // Delete functionality
    item.querySelector('.delete').addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      localStorage.setItem('tasks', JSON.stringify(tasks));
      renderTasks();
    });

    taskList.appendChild(item);
  });
}

addBtn.addEventListener('click', () => {
  if (input.value.trim() === '') return alert('Please enter a task');
  let newTask = { id: Date.now(), text: input.value.trim() };
  tasks.push(newTask);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  input.value = '';
  renderTasks();
});

renderTasks();
