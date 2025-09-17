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