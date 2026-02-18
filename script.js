// 保存されているタスクを読み込む
window.addEventListener("load", loadTasks);

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const completedList = document.getElementById("completedList");

addBtn.addEventListener("click", addTask);

// Enterキーでも追加
taskInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  // ここでだけ時間を付ける
  const now = new Date();
  const timeString =
    now.getFullYear() + "/" +
    String(now.getMonth() + 1).padStart(2, "0") + "/" +
    String(now.getDate()).padStart(2, "0") + " " +
    String(now.getHours()).padStart(2, "0") + ":" +
    String(now.getMinutes()).padStart(2, "0");

  const displayText = taskText + " [" + timeString + "]";

  createTaskElement(displayText, false);
  saveTasks();

  taskInput.value = "";
}

function createTaskElement(taskText, completed = false) {
  const li = document.createElement("li");

  // チェックボックス
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  // テキスト
  const textSpan = document.createElement("span");
  textSpan.textContent = taskText;

  if (completed) {
    li.classList.add("completed");
  }

  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed");

    if (checkbox.checked) {
      completedList.appendChild(li);
    } else {
      taskList.appendChild(li);
    }

    saveTasks();
  });

  // 削除ボタン
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "削除";
  deleteBtn.className = "delete-btn";

  deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(checkbox);
  li.appendChild(textSpan);
  li.appendChild(deleteBtn);

  // 初期配置
  if (completed) {
    completedList.appendChild(li);
  } else {
    taskList.appendChild(li);
  }
}

function saveTasks() {
  const tasks = [];

  document.querySelectorAll("#taskList li").forEach(li => {
    const text = li.querySelector("span").textContent;
    const completed = li.querySelector("input").checked;
    tasks.push({ text, completed });
  });

  document.querySelectorAll("#completedList li").forEach(li => {
    const text = li.querySelector("span").textContent;
    const completed = li.querySelector("input").checked;
    tasks.push({ text, completed });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(task => {
    createTaskElement(task.text, task.completed);
  });
}
