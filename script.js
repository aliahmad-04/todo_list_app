// getting references to HTML elements
const inputBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// for check that addTodo function is working properly

// const addTodo = () => {
//     alert('addTodo function');
// }
let editTodo = null;

// now we will create addTodo function
const addTodo = () => { 
    const inputText = inputBox.value.trim();  //trim to remove extra spaces in input
    if (inputText.length === 0) {
        alert("Empty todo cannot be added");
        return false;
    }

     // now for edit functionality
     // if the button is in edit mode
    if (addBtn.value === 'Edit') {
        editLocalTodos(editTodo.target.previousElementSibling.innerHTML); // to edit in local storage, previous ElementSibling is used to get the <p> element
         // now to edit in the UI
        editTodo.target.previousElementSibling.innerHTML = inputText;  // updating the text inside <p> element
        addBtn.value = 'Add'; // change button back to add mode
        inputBox.value = ''; // clear input box when edit is done
    }
    // else for add functionality
    else {
        const li = document.createElement('li'); // creating li element for todo item 
        const p = document.createElement('p');  // creating p element for todo text
        p.innerHTML = inputText;
        // <li> is the parent of <p>
        li.appendChild(p); // adding p as child of li element 
        //  for edit button 
        const editBtn = document.createElement('button'); // creating button element
        editBtn.innerText = 'Edit';
        editBtn.classList.add('editbtn'); // make a class for button in css


        // For delete button
        const deleteBtn = document.createElement('button'); // creating button element
        deleteBtn.innerText = 'Delete';
        deleteBtn.classList.add('deletebtn');  // make a class for button in css



        li.appendChild(editBtn); // adding edit button as child of li element for editing todo 
        li.appendChild(deleteBtn); // adding delete button as child of li element for deleting todo
        todoList.appendChild(li); // adding the li element to the todoList ul element 
        inputBox.value = '';

        savelocalTodos(inputText); // saving todo to local storage
    }
}
// now for updateTodo function for edit and delete functionality
const updateTodo = (e) => {      // e is passed as a parameter to get event details
    // console.log(e.target.innerHTML);
    if (e.target.innerHTML === 'Delete') {    // if delete button is clicked
        const li = e.target.parentElement;   
        // only remove if it's still a child (prevents NotFoundError when another handler already removed it)
        if (li && li.parentElement === todoList) {  
            todoList.removeChild(li);  // remove from UI
            removeLocalTodos(li);   // remove from local storage
        }
    }
    // for edit functionality 
    if (e.target.innerHTML === 'Edit') {
        inputBox.value = e.target.previousElementSibling.innerHTML;
        inputBox.focus(); // focus on input box for editing 
        addBtn.value = 'Edit';  // change button to edit mode
        editTodo = e;  // store the event for later use in addTodo function
    }
}
//  now for local storage
const savelocalTodos = (todo) => {
    let todos;
    if (localStorage.getItem('todos') === null) {   // if there is no todos item in local storage
        todos = []; // initialize empty array for todos, its used to store todos
    } else {
        todos = JSON.parse(localStorage.getItem('todos'));  // get the todos from local storage and parse it to array, json parsing is needed as local storage stores data as strings
    }
    todos.push(todo);  // add new todo to todos array, push method adds element to end of array
    localStorage.setItem('todos', JSON.stringify(todos));  // save updated todos array back to local storage as string, json stringify is used to convert array to string
}
// now for getlocalTodos function
const getLocalTodos = () => {  // to get todos from local storage when document is loaded
    let todos;
    if (localStorage.getItem('todos') === null) {    // if there is no todos item in local storage
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem('todos'));
        todos.forEach(todo => {
            const li = document.createElement('li');
            const p = document.createElement('p');
            p.innerHTML = todo; // setting the todo text
            li.appendChild(p);
            //  for edit button
            const editBtn = document.createElement('button'); // creating button element
            editBtn.innerText = 'Edit';
            editBtn.classList.add('editbtn'); // make a class for button in css
            // use event delegation (updateTodo) for edit behavior; do not attach per-item listeners here
            // For delete button
            const deleteBtn = document.createElement('button'); // creating button element
            deleteBtn.innerText = 'Delete';
            deleteBtn.classList.add('deletebtn');  // make a class for button in css
            // use event delegation (updateTodo) for delete behavior; do not attach per-item listeners here

            li.appendChild(editBtn); 
            li.appendChild(deleteBtn);  
            todoList.appendChild(li); // adding the li element to the todoList ul element
        });
    }
}
// now for removeLocalTodos function 
const removeLocalTodos = (todo) => {
    let todos;
    if (localStorage.getItem('todos') === null) {   
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem('todos'));    // get the todos from local storage and parse it to array
    }
    let todoText = todo.children[0].innerText;
    let todoIndex = todos.indexOf(todoText);
    todos.splice(todoIndex, 1);    // remove 1 element at todoIndex, splice method is used to remove element from array
    localStorage.setItem('todos', JSON.stringify(todos));

}
// now for editLocalTodos function
const editLocalTodos = (todo) => {
    let todos = JSON.parse(localStorage.getItem('todos')) || [];  // get todos from local storage or initialize empty array 
    let todoIndex = todos.indexOf(todo);
    if (todoIndex > -1) {  // check if todo exists
        todos[todoIndex] = inputBox.value;  // update the todo at todoIndex with new value from input box
        localStorage.setItem('todos', JSON.stringify(todos));
    }
}
document.addEventListener('DOMContentLoaded', getLocalTodos); // to load todos when document is loaded
addBtn.addEventListener('click', addTodo); // now for addTodo function
todoList.addEventListener('click', updateTodo); // now for updateTodo function