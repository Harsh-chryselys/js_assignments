import { getTodos, addTodo, toggleTodo, deleteTodo, getFiltered } from './todoModel.js';
import { els, renderList, setActiveFilter } from './todoView.js';

//current filter state
let currentFilter = 'all';

//inital render

const mount = () => {
renderList(getFiltered(currentFilter));
setActiveFilter(currentFilter);
}

//Add task via form submit (handles enter and button click)
els.form.addEventListener('submit', (e) => {
    e.preventDefault();
    addTodo(els.input.value);
    els.input.value = '';
    renderList(getFiltered(currentFilter));
});

//Toggle / Delete via event delegation
els.list.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    const id = Number(li.dataset.id);

    if(e.target.classList.contains('toggle')){
        toggleTodo(id);
        renderList(getFiltered(currentFilter));
    } else if(e.target.classList.contains('delete-btn')){
        deleteTodo(id);
        renderList(getFiltered(currentFilter));
    }
});


//Filter button click
els.filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        currentFilter = e.target.dataset.filter;
        setActiveFilter(currentFilter);
        renderList(getFiltered(currentFilter));
    });
});

//Mount the app
mount();