const button = document.getElementById("addTaskBtn");
const inputElement = document.getElementById("taskInput");

// Array to store all tasks
let tasks = [];

// Helper functions for localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const storedTasks = localStorage.getItem('tasks');
  if (storedTasks) {
    return JSON.parse(storedTasks);
  }
  return [];
}

function addTask() {
  const taskText = document.getElementById("taskInput").value;

  if (taskText !== "") {

    // STEP 1: Create a task object
    const taskObject = {
      id: Date.now(), // Unique ID using timestamp
      text: taskText,
      completed: false
    };

    // STEP 2: Add to tasks array
    tasks.push(taskObject);

    // STEP 3: Save to localStorage
    saveTasks();

    // STEP 4: Display the task on screen
    displayTask(taskObject);

    // STEP 5: Clear input
    document.getElementById("taskInput").value = "";
  }
}

function displayTask(taskObject) {
  // Create <li>
  const newTask = document.createElement("li");
  newTask.textContent = taskObject.text;
  newTask.setAttribute('data-id', taskObject.id); // Store the ID

  // If already completed, add the class
  if (taskObject.completed) {
    newTask.classList.add('completed');
  }

  // Get the <ul>
  const tasklist = document.getElementById("taskList");
  tasklist.appendChild(newTask);

  // Mark as complete when clicked
  newTask.addEventListener('click', function() {
    newTask.classList.toggle('completed');

    // Update the task in the array
    const task = tasks.find(t => t.id === taskObject.id);
    if (task) {
      task.completed = !task.completed;
      saveTasks();
    }
  });

  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener('click', function() {
    // Remove from DOM
    newTask.remove();

    // Remove from tasks array
    tasks = tasks.filter(t => t.id !== taskObject.id);
    saveTasks();
  });

  newTask.appendChild(deleteBtn);
}

// Load tasks when page loads
tasks = loadTasks();
tasks.forEach(task => displayTask(task));

// Event listeners
inputElement.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    addTask();
  }
});

button.addEventListener('click', addTask);