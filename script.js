// script.js — To-Do List CRUD App
(() => {
  const STORAGE_KEY = 'todo_crud_tasks_v1';

  // Load tasks from localStorage
  function loadTasks() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  // Save tasks to localStorage
  function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
  }

  let tasks = loadTasks();

  const newTaskInput = document.getElementById('newTask');
  const addBtn = document.getElementById('addBtn');
  const taskList = document.getElementById('taskList');

  // CREATE
  function createTask(text) {
    if (!text.trim()) return;
    const task = { id: uid(), text: text.trim(), completed: false };
    tasks.push(task);
    saveTasks(tasks);
    render();
  }

  // UPDATE
  function updateTask(id, updates) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    Object.assign(task, updates);
    saveTasks(tasks);
    render();
  }

  // DELETE
  function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks(tasks);
    render();
  }

  // RENDER
  function render() {
    taskList.innerHTML = '';
    if (tasks.length === 0) {
      taskList.innerHTML = '<p style="text-align:center;color:gray;">No tasks yet — add one above!</p>';
      return;
    }

    tasks.forEach((task) => {
      const div = document.createElement('div');
      div.className = 'item';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = task.completed;
      checkbox.addEventListener('change', () => updateTask(task.id, { completed: checkbox.checked }));

      const textDiv = document.createElement('div');
      textDiv.className = 'text' + (task.completed ? ' completed' : '');
      textDiv.textContent = task.text;

      const actions = document.createElement('div');
      actions.className = 'actions';

      const editBtn = document.createElement('button');
      editBtn.className = 'icon-btn';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => startEdit(task, div, textDiv));

      const delBtn = document.createElement('button');
      delBtn.className = 'icon-btn';
      delBtn.style.background = '#ef4444';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', () => {
        if (confirm('Delete this task?')) deleteTask(task.id);
      });

      actions.appendChild(editBtn);
      actions.appendChild(delBtn);

      div.appendChild(checkbox);
      div.appendChild(textDiv);
      div.appendChild(actions);
      taskList.appendChild(div);
    });
  }

  // EDIT
  function startEdit(task, rowEl, textEl) {
    const editInput = document.createElement('input');
    editInput.value = task.text;
    editInput.className = 'edit-input';

    const saveBtn = document.createElement('button');
    saveBtn.className = 'icon-btn';
    saveBtn.textContent = 'Save';

    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'icon-btn';
    cancelBtn.textContent = 'Cancel';
    cancelBtn.style.background = '#6b7280';

    const controls = document.createElement('div');
    controls.className = 'actions';
    controls.appendChild(saveBtn);
    controls.appendChild(cancelBtn);

    const actions = rowEl.querySelector('.actions');
    textEl.style.display = 'none';
    actions.style.display = 'none';
    rowEl.insertBefore(editInput, actions);
    rowEl.insertBefore(controls, actions);

    editInput.focus();

    saveBtn.addEventListener('click', () => {
      const newText = editInput.value.trim();
      if (newText) updateTask(task.id, { text: newText });
    });

    cancelBtn.addEventListener('click', () => {
      editInput.remove();
      controls.remove();
      textEl.style.display = '';
      actions.style.display = '';
    });
  }

  // ADD BUTTON
  addBtn.addEventListener('click', () => {
    createTask(newTaskInput.value);
    newTaskInput.value = '';
  });

  newTaskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      createTask(newTaskInput.value);
      newTaskInput.value = '';
    }
  });

  // INITIAL RENDER
  render();
})();
