// js/todoView.js

// DOM refs
export const els = {
    form: document.getElementById('todoForm'),
    input: document.getElementById('todoInput'),
    addBtn: document.getElementById('addbtn'),
    list: document.getElementById('todo-list'),
    filterBtns: Array.from(document.querySelectorAll('.filter-btn')),
  };
  
  
  // Render a single item as HTML string (template literals)
  const todoItemHTML = ({ id, title, completed }) => `
    <li class="todo-item ${completed ? 'completed' : ''}" data-id="${id}">
      <input type="checkbox" class="toggle" ${completed ? 'checked' : ''} aria-label="Toggle completed" />
      <span class="todo-title">${title ?? ''}</span>
      <button class="delete-btn" aria-label="Delete">Delete</button>
    </li>
  `;
  
  // Render the entire list
  export const renderList = (todos) => {
    // Safe access via optional chaining for robustness
    const items = Array.isArray(todos?.map) ? todos : [];
    els.list.innerHTML = items.map(t => todoItemHTML(t)).join('');
  };
  
  // Apply visual state to active filter button
  export const setActiveFilter = (filter) => {
    els.filterBtns.forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.filter === filter);
    });
  };
  