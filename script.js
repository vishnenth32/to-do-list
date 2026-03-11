function login(){

let username=document.getElementById("username").value.trim();
let password=document.getElementById("password").value.trim();

if(username==="admin" && password==="1234"){

localStorage.setItem("loggedIn","true");

window.location.href="dashboard.html";

}else{

document.getElementById("error").innerText="Invalid login";

}

}


if(window.location.pathname.includes("dashboard.html")){

if(localStorage.getItem("loggedIn")!=="true"){

window.location.href="login.html";

}

}


function showToast(message){

let toast=document.getElementById("toast");

toast.innerText=message;

toast.classList.add("show");

setTimeout(()=>{

toast.classList.remove("show");

},2000);

}


function addTask(){

let taskInput=document.getElementById("taskInput");

let taskText=taskInput.value.trim();

if(taskText==="") return;

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

tasks.push({text:taskText,completed:false});

localStorage.setItem("tasks",JSON.stringify(tasks));

taskInput.value="";

displayTasks();

showToast("Task Added ✔");

}


function displayTasks(){

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

let taskList=document.getElementById("taskList");

if(!taskList) return;

taskList.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

li.innerHTML=`
<input type="checkbox" ${task.completed?"checked":""} onclick="toggleTask(${index})">

<span class="task-text ${task.completed?"completed":""}">
${task.text}
</span>

<span class="icon" onclick="editTask(${index})">✏️</span>

<span class="icon" onclick="deleteTask(${index})">🗑️</span>
`;

taskList.appendChild(li);

});

}


function toggleTask(index){

let tasks=JSON.parse(localStorage.getItem("tasks"));

tasks[index].completed=!tasks[index].completed;

localStorage.setItem("tasks",JSON.stringify(tasks));

displayTasks();

}


function editTask(index){

let tasks=JSON.parse(localStorage.getItem("tasks"));

let newTask=prompt("Edit task:",tasks[index].text);

if(newTask && newTask.trim()!==""){

tasks[index].text=newTask;

localStorage.setItem("tasks",JSON.stringify(tasks));

displayTasks();

showToast("Task Updated ✏️");

}

}


function deleteTask(index){

let tasks=JSON.parse(localStorage.getItem("tasks"));

tasks.splice(index,1);

localStorage.setItem("tasks",JSON.stringify(tasks));

displayTasks();

showToast("Task Deleted 🗑️");

}


function logout(){

localStorage.removeItem("loggedIn");

window.location.href="login.html";

}


displayTasks();