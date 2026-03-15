// 1. SELECT DOM ELEMENTS
const taskForm = document.querySelector('form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// 2. INITIALIZE DATA (The line you wrote!)
// Checks storage first. If empty, starts with a blank array [].
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// 3. RENDER ON LOAD
// Immediately loop through whatever we found and put it on screen.
if (tasks.length > 0) {
  tasks.forEach(task => {
    createDOMElement(task);
  });
}

// 4. HELPER FUNCTION (Visuals Only)
const createDOMElement = (taskValue) =>  {
  const li = document.createElement('li');
  li.innerText = taskValue;
  
  const btn = document.createElement('button');
  btn.innerText = 'Delete';
  
  // Note: This still only deletes from the screen (DOM), not the array/storage!
  btn.addEventListener('click', () => {
    li.remove();
  });

  li.appendChild(btn);
  taskList.appendChild(li);
}

// 5. HANDLE SUBMIT (Data + Visuals)
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const value = taskInput.value;
  
  if (value) {
    // A. Add to Array
    tasks.push(value);
    
    // B. Save to Storage (The Persistence)
    localStorage.setItem('tasks', JSON.stringify(tasks));
    
    // C. Add to Screen
    createDOMElement(value);
    
    // D. Reset Input
    taskInput.value = '';
  }
});


