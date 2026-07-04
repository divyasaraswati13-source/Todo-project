let taskList = document.getElementById("taskList");

window.onload = function () {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => createTask(task.text, task.completed));
};

function addTask() {

    let input = document.getElementById("taskInput");

    let text = input.value.trim();

    if(text === "") return;

    createTask(text,false);

    saveTasks();

    input.value="";
}

function createTask(text,completed){

    let li=document.createElement("li");

    li.innerHTML=`
        <span>${text}</span>
        <button class="delete">Delete</button>
    `;

    if(completed){
        li.querySelector("span").classList.add("completed");
    }

    li.querySelector("span").onclick=function(){

        this.classList.toggle("completed");

        saveTasks();
    };

    li.querySelector(".delete").onclick=function(){

        li.remove();

        saveTasks();
    };

    taskList.appendChild(li);
}

function saveTasks(){

    let tasks=[];

    document.querySelectorAll("#taskList li").forEach(li=>{

        tasks.push({

            text:li.querySelector("span").innerText,

            completed:li.querySelector("span").classList.contains("completed")
        });

    });

    localStorage.setItem("tasks",JSON.stringify(tasks));

}