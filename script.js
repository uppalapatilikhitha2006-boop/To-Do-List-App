const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearBtn = document.getElementById("clearBtn");

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){
  if(e.key === "Enter"){
    addTask();
  }
});

clearBtn.addEventListener("click", () => {
  taskList.innerHTML = "";
  updateCount();
});

function addTask(){

  let taskText = taskInput.value.trim();

  if(taskText === ""){
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <span>${taskText}</span>

    <div class="task-actions">
      <button class="done-btn">✓</button>
      <button class="edit-btn">Edit</button>
      <button class="delete-btn">✕</button>
    </div>
  `;

  const doneBtn = li.querySelector(".done-btn");
  const editBtn = li.querySelector(".edit-btn");
  const deleteBtn = li.querySelector(".delete-btn");

  doneBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  editBtn.addEventListener("click", () => {

    const span = li.querySelector("span");

    let updatedText = prompt("Edit your task", span.textContent);

    if(updatedText !== null && updatedText.trim() !== ""){
      span.textContent = updatedText;
    }

  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateCount();
  });

  taskList.appendChild(li);

  taskInput.value = "";

  updateCount();
}

function updateCount(){
  taskCount.textContent = taskList.children.length;
}

function filterTasks(type){

  const tasks = document.querySelectorAll("li");

  tasks.forEach(task => {

    switch(type){

      case "all":
        task.style.display = "flex";
        break;

      case "completed":
        task.style.display = task.classList.contains("completed")
        ? "flex"
        : "none";
        break;

      case "pending":
        task.style.display = !task.classList.contains("completed")
        ? "flex"
        : "none";
        break;
    }

  });

}