let todos = [];
let uptadeId = null;

const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

addBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTodo();
});
function addTodo() {
  const todoText = todoInput.value;
  if (todoText.trim() === "") {
    alert("Hech qanday malumot kiritilmagan");
    return;
  }
  if (uptadeId) {
    updated(uptadeId, todoText);
    uptadeId = null;
    addBtn.innerHTML = "Add";
  } else {
    todos.push({
      id: Date.now(),
      text: todoText,
      isCompleted: false,
    });
  }

  todoInput.value = "";
  renderTodo();
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id
      ? {
          ...todo,
          isCompleted: !todo.isCompleted,
        }
      : todo
  );

  renderTodo();
}
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  renderTodo();
}
function editTodo(id) {
  uptadeId = id;
  addBtn.innerHTML = "O'zgartish";
  todoInput.value = todos.find((todo) => todo.id === id).text;
}

function updated(id, newtext) {
  todos = todos.map((todo) =>
    todo.id === id
      ? {
          ...todo,
          text: newtext,
        }
      : todo
  );
}
function renderTodo() {
  if (todos.length === 0) {
    todoList.innerHTML = `
    <p class="text-center text-gray-500 py-4">Hech qanday ma'lumot yo'q</p>
    `;
    return;
  }

  todoList.innerHTML = todos
    .map(
      (todo) => `
      <div class="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-lg shadow-md mb-3">
        <div class="flex items-center gap-3">
          <input type="checkbox" class="w-5 h-5 accent-green-500 cursor-pointer" ${
            todo.isCompleted ? "checked" : ""
          } 
            onclick="toggleTodo(${todo.id})"
          />
        <span class="text-lg break-words max-w-[250px] ${
          todo.isCompleted ? "line-through text-gray-500" : "text-gray-800"
        }">
  ${todo.text}
</span>

        </div>

        <div class="flex gap-2">
          <button 
            onclick="editTodo(${todo.id})" 
            class="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            ✏️ Tahrirlash
          </button>
          <button 
            onclick="deleteTodo(${todo.id})" 
            class="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            ❌ O'chirish
          </button>
        </div>
      </div>
    `
    )
    .join("");
}
renderTodo();
