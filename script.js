const STORAGE_KEY = "crayon-todos";

const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");
const empty = document.getElementById("empty");
const count = document.getElementById("count");
const template = document.getElementById("item");

let todos = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter((t) => t && typeof t.text === "string") : [];
  } catch {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // Storage is blocked or full: the list still works until the page closes
  }
}

// Call after anything that changes how many items there are or how many are done
function updateStatus() {
  const left = todos.filter((t) => !t.done).length;
  empty.hidden = todos.length > 0;
  count.hidden = todos.length === 0;
  count.classList.toggle("clear", left === 0);
  count.querySelector("b").textContent = left || "all";
  count.querySelector("span").textContent = left ? "left" : "done!";
}

function createItem(todo) {
  const li = template.content.firstElementChild.cloneNode(true);
  const checkbox = li.querySelector("input");
  const remove = li.querySelector(".delete");

  li.dataset.color = todo.color % 3;
  li.classList.toggle("done", todo.done);
  li.querySelector(".text > span").textContent = todo.text;
  checkbox.checked = todo.done;
  remove.setAttribute("aria-label", `Delete: ${todo.text}`);

  checkbox.addEventListener("change", () => {
    todo.done = checkbox.checked;
    li.classList.toggle("done", todo.done);
    save();
    updateStatus();
  });

  remove.addEventListener("click", () => {
    const neighbour = li.nextElementSibling || li.previousElementSibling;
    todos = todos.filter((t) => t !== todo);
    li.remove();
    save();
    updateStatus();
    (neighbour ? neighbour.querySelector(".delete") : input).focus();
  });

  return li;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const last = todos[todos.length - 1];
  const todo = { text, done: false, color: last ? (last.color + 1) % 3 : 0 };
  todos.push(todo);
  const li = createItem(todo);
  li.classList.add("new");
  li.addEventListener("animationend", () => li.classList.remove("new"), { once: true });
  list.append(li);
  save();
  updateStatus();
  input.value = "";
  input.focus();
});

list.append(...todos.map(createItem));
updateStatus();
