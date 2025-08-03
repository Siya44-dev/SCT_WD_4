function addTask() {
  const taskText = document.getElementById('taskInput').value.trim();
  const taskDate = document.getElementById('taskDate').value;
  if (!taskText || !taskDate) {
    alert('Please enter both task and date/time.');
    return;
  }

  const taskList = document.getElementById('taskList');
  const li = document.createElement('li');
  li.className = 'task-item';
  const formattedDate = new Date(taskDate).toLocaleString();
  li.innerHTML = `
    <span><strong>${taskText}</strong><br><small>${formattedDate}</small></span>
    <div>
      <button onclick="markDone(this)">✅</button>
      <button onclick="editTask(this)">✏️</button>
      <button onclick="deleteTask(this)">🗑️</button>
    </div>`;
  taskList.appendChild(li);
  document.getElementById('taskInput').value = '';
  document.getElementById('taskDate').value = '';
}

function markDone(button) {
  const item = button.closest('.task-item');
  item.classList.toggle('completed');
}

function deleteTask(button) {
  const item = button.closest('.task-item');
  item.remove();
}

function editTask(button) {
  const item = button.closest('.task-item');
  const textSpan = item.querySelector('span');
  const [taskTextLine, dateLine] = textSpan.innerHTML.split('<br>');
  const newTask = prompt('Edit task:', taskTextLine.replace('<strong>', '').replace('</strong>', ''));
  if (newTask) {
    textSpan.innerHTML = `<strong>${newTask}</strong><br>${dateLine}`;
  }
}
