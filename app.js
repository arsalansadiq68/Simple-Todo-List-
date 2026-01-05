    function addTask() {
  var input = document.getElementById("taskInput");
  var taskText = input.value.trim();

  if (taskText === "") return;

  var li = document.createElement("li");

  var span = document.createElement("span");
  span.textContent = taskText;
  span.onclick = function () {
    li.classList.toggle("completed");
  };

  var editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit";
  editBtn.onclick = function () {
    var newText = prompt("Edit task:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
      span.textContent = newText;
    }
  };

  var removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.className = "remove";
  removeBtn.onclick = function () {
    li.remove();
  };

  var btnGroup = document.createElement("div");
  btnGroup.appendChild(editBtn);
  btnGroup.appendChild(removeBtn);

  li.appendChild(span);
  li.appendChild(btnGroup);

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}
