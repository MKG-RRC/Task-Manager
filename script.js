const button = document.getElementById("addTaskBtn");
const inputElement = document.getElementById("taskInput");

function addTask(){
  // Get the value entered from the input text field
   const taskText = document.getElementById("taskInput").value;

   // Check the field if empty or not
   if (taskText !== "") {

    //Create a new <li> element for the task entered
    const newTask = document.createElement("li");

    // Set the text inside li
    newTask.textContent = taskText;

    // Get the ul list
    const tasklist = document.getElementById("taskList");

    // Append the li to the ul
    tasklist.appendChild(newTask);

    // Mark task as complete when clicked
    newTask.addEventListener('click', function() {
      newTask.classList.toggle('completed');
    });

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // AddEventListener for Delete button
    deleteBtn.addEventListener('click', function() {
        newTask.remove();
    });

    // Append delete button
    newTask.appendChild(deleteBtn);

    // clear the input field once entered
    document.getElementById("taskInput").value = "";
   }
}

// Enter key to add task
inputElement.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    addTask();
  }
});

// Button click to add task
button.addEventListener('click', addTask);