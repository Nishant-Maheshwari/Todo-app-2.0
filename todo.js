///// Selectors /////
let mainDiv = document.querySelector('.mainDiv');
let nameInput = document.querySelector('.taskName');
let dateInput = document.querySelector('.taskDate');
let taskCategoryInput = document.querySelector('.taskCategory') 
let addTaskButton = document.querySelector('.addTask');
let searchButton = document.querySelector('.searchTask');
let taskDisplay = document.querySelector('.taskDisplayHTML');
// let taskDisplay = document.createElement('div');
// document.body.append(taskDisplay);

///selectors for category Display////
let taskCategoryFilter = document.querySelector('.taskCategoryFilter');
let filteredCategoryDiv = document.querySelector('.filteredCategory');

///// Data /////
let taskList = [];
////category////

///// Functions /////

// Add a new task
function addTask() {
  let name = nameInput.value;
  let date = dateInput.value;
  let Category = taskCategoryInput.value
if (!name || !date) {
    alert("Please enter both task name and date.");
    return;
  }
  taskList.push({
    name,
    date,
    Category,
    completed: false
  }); 
  nameInput.value = '';
  dateInput.value = '';

  // taskSorting()
  renderTasks(); // update display
  showNotification(taskList.length - 1,'Task added successfully!...')
  
} 


// function taskSorting(){
//   let workTask = taskList.filter((task)=> task.Category === "Work");
//   let schoolTask = taskList.filter((task)=> task.Category === "School");
//   let homeTask = taskList.filter((task)=> task.Category === "Home");
//   let personelTask = taskList.filter((task)=> task.Category === "Personal");

// function taskCategoryFiltering(){
//   let selected = taskCategoryFilter.value
//   let html = ''; 
//   if(selected === 'Work'){
//     html = ``;
//     workTask.forEach((task,index)=>{
//     html += createHTML(task,index)
//     })}
//   if(selected === 'School'){
//     html = ``;
//     schoolTask.forEach((task,index)=>{
//     html += createHTML(task,index)
//     })}
//   if(selected === 'Home'){
//     html = ``;
//     homeTask.forEach((task,index)=>{
//     html += createHTML(task,index)
//     })}
//   if(selected === 'Personal'){
//     html = ``;
//     personelTask.forEach((task,index)=>{
//     html += createHTML(task,index)
//     })} 
//     filteredCategoryDiv.innerHTML = html
//   } 
//   taskCategoryFilter.addEventListener('change',taskCategoryFiltering) 
// }

// function taskSorting(){
//   let workTask = [];
//   let schoolTask = [];
//   let homeTask = [];
//   let personelTask = [];

//   taskList.forEach((task,index)=>{

//  if(task.Category === "Work"){
//  workTask.push(task)
//  }
//  else if
//  (task.Category === "School"){
//  schoolTask.push(task)
//  }
//  else if
//  (task.Category === "Home"){
//   homeTask.push(task)
//  }
//  else if
//  (task.Category === "Personal"){
//   personelTask.push(task)
//  }
//   })

// function taskCategoryFiltering(){
//   let selected = taskCategoryFilter.value
//   let html = ''; 
//   if(selected === 'Work'){
//     html = ``;
//     workTask.forEach((task,index)=>{
//     html += createHTML(task,index)
//     })}
//   if(selected === 'School'){
//     html = ``;
//     schoolTask.forEach((task,index)=>{
//     html += createHTML(task,index)
//     })}
//   if(selected === 'Home'){
//     html = ``;
//     homeTask.forEach((task,index)=>{
//     html += createHTML(task,index)
//     })}
//   if(selected === 'Personal'){
//     html = ``;
//     personelTask.forEach((task,index)=>{
//     html += createHTML(task,index)
//     })} 
//     filteredCategoryDiv.innerHTML = html
//   } 
//   taskCategoryFilter.addEventListener('change',taskCategoryFiltering) 
// }






function taskCategoryFiltering(){
  let selected = taskCategoryFilter.value;
  let filteredCategory = taskList.filter((task)=>{
    return task.Category.includes(selected)
  }) 
 let html = '';
 filteredCategory.forEach((task,index)=>{
 html += createHTML(task,index)
 }) 
 filteredCategoryDiv.innerHTML = html
  
} 
taskCategoryFilter.addEventListener('change',taskCategoryFiltering)



function searchTask(){
  let searchInput = document.querySelector('.search').value 
  let html = ''
 let filtered = taskList.filter((task,index)=>{
   return task.name.includes(searchInput)
}) 
filtered.forEach((task,index)=>{
html += createHTML(task,index)

})  

 taskDisplay.innerHTML = html
}


// Create HTML for a single task
function createHTML(task, index) {
  let name = task.name;
  let date = task.date;
  let Category = task.Category
  let isDone = task.completed;

  let checkedVisuals = '';
  let buttonText = 'check';
  let defaultButtons = `<button onclick ="editTasks(${index})">Edit</button>
     <button onclick="deleteTask(${index})">Delete</button>`;

  if (isDone) {
    checkedVisuals = `<div>Task completed</div>`;
    buttonText = 'uncheck';
    defaultButtons = '';
  }

  return `
  <div class = "taskItem taskItem-container-${index}">
    <div>${name}</div> 
    <div>${date}</div>
    <div>category:${Category}</div>
    ${defaultButtons}
    ${checkedVisuals}
    <button class="markedButton" onclick="markedAsDone(${index})">${buttonText}</button>
    <div class = "notification-${index}"></div>
    </div>
   
  `;
}

// Toggle task as done / undone
function markedAsDone(index) {
  taskList[index].completed = !taskList[index].completed;
  renderTasks();
}

function editTasks(index){
let taskItemComntanier = document.querySelector(`.taskItem-container-${index}`)
let originalName = taskList[index].name;
let originalDate = taskList[index].date;
let originaCategory = taskList[index].Category

taskItemComntanier.innerHTML = `<div><input type="text" class="editedNameInput-${index}" 
                                value="${originalName}">
                                <input type="date" class="editedDateInput-${index}" 
                                value="${originalDate}">
                                      <select value= "${originaCategory}" class="editedCategory-${index}">
                                      <option value=""></option>
                                      <option value="Work">Work</option>
                                      <option value="Home">Home</option>
                                      <option value="School">School</option>
                                      <option value="Personal">Personal</option>
                                      </select>
                                      <button onclick = "saveTasks(${index})">Save</button>
                                <button onclick = "cancelEdit()" >cancel</button></div>`
} 

function saveTasks(index){
  let editedName = document.querySelector(`.editedNameInput-${index}`);
  let editedDate = document.querySelector(`.editedDateInput-${index}`);
  let editedCategory = document.querySelector(`.editedCategory-${index}`)
  let originalName = taskList[index].name;
  let originalDate = taskList[index].date;
  let originaCategory = taskList[index].Category
  let nameModify = editedName.value !== originalName
  let dateModify = editedDate.value !== originalDate
  let categoryModify = editedCategory.value !== originaCategory
  taskList[index].name = editedName.value;
  taskList[index].date = editedDate.value;
  taskList[index].Category = editedCategory.value
  renderTasks() 
  let message = editNotify(nameModify,dateModify,categoryModify)
  showNotification(index,message)
  
}

function showNotification(index,message){
  let notificationDiv= document.querySelector(`.notification-${index}`);
  
  setTimeout(() => {
    notificationDiv.innerHTML = message;
  }, 1000);
  setTimeout(()=>{
notificationDiv.innerHTML = ''
  },2000)
}
function editNotify(nameModify,dateModify,categoryModify){
 
   if (nameModify && dateModify && categoryModify) {
    return "Name, date and category edited!";
  } else if (nameModify && dateModify) {
    return "Name and date edited!";
  } else if (nameModify && categoryModify) {
    return "Name and category edited!";
  } else if (dateModify && categoryModify) {
    return "Date and category edited!";
  }
  else if (nameModify) {
    return "Name edited!";
  } else if (dateModify) {
    return "Date edited!";
  } else if (categoryModify){
    return "Category edited!";
  }else {
    return "No changes made.";
  }
}


function cancelEdit(){
  renderTasks()
}
// Render all tasks
function renderTasks() {
  let html = "";

  taskList.forEach((task, index) => {
    html += createHTML(task, index);
  });

  taskDisplay.innerHTML = html;
}

// Delete a task
function deleteTask(index) {
  taskList.splice(index, 1);
  renderTasks();
}

// Event listener for adding task
addTaskButton.addEventListener('click', addTask);
searchButton.addEventListener('click',searchTask);
