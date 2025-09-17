// js/todoModel.js

// Storage key
const STORAGE_KEY = 'mini_todos_v1';

// Seed with 5 sample tasks on first run
const seedTodos = [
  { id: Date.now() - 4, title: 'Read ES6 modules guide', completed: false },
  { id: Date.now() - 3, title: 'Add 5 sample tasks', completed: true },
  { id: Date.now() - 2, title: 'Wire up Add button', completed: false },
  { id: Date.now() - 1, title: 'Toggle with checkbox', completed: false },
  { id: Date.now(),     title: 'Delete with button', completed: false },
];

let todos = [];

const loadFromStorage = () => {
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return null;
    const parsed = JSON.parse(raw);
    const items = Array.isArray(parsed?.items) ? parsed.items : parsed;
    return Array.isArray(items) ? items : null;
  } catch {
    return null;
  }
};

const saveToStorage = () => {
  //save as an object to demonstarte optional chainin
  localStorage.setItem(STORAGE_KEY, JSON.stringify({items: todos}));
}

const init = () => {
  const loaded = loadFromStorage();
  todos = loaded ?? seedTodos;
  saveToStorage();
};

// CRUD operations
export const getTodos = () => todos;

export const addTodo = (title) => {
  const trimmed = title.trim();
  if (!trimmed) return;
  const newTodo = { id: Date.now(), title: trimmed, completed: false };
  todos = [...todos, newTodo]; // spread
  saveToStorage();
};

export const toggleTodo = (id) => {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveToStorage();
};

export const deleteTodo = (id) => {
  todos = todos.filter(todo => todo.id !== id);
  saveToStorage();
};

export const getFiltered = (filter) => {
  if (filter === 'completed') return todos.filter(t => t.completed);
  if (filter === 'active') return todos.filter(t => !t.completed);
  return todos;
};

// Boot model
init();