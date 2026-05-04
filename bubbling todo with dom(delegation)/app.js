let addBtn = document.querySelector("#addTaskBtn");
let input = document.querySelector("#taskInput");
let taskList = document.querySelector("#taskList");
let deleteBtns = document.querySelectorAll("#deleteTasksBtn");
addBtn.addEventListener("click", function() {
    let task = input.value;
    if (task) {
        let li = document.createElement("li");
        li.textContent = task;
        taskList.appendChild(li);
        input.value = "";
        let deleteBtns = document.createElement("button");
        deleteBtns.textContent = "delete task";
        deleteBtns.id = "deleteTasksBtn";
        li.appendChild(deleteBtns);
        // deleteBtns.addEventListener("click", deleteTask);
    }
});
taskList.addEventListener("click", function(event) {
    console.dir(event.target.nodeName);

});
taskList.addEventListener("click", function(event) {
    if(event.target.nodeName === "BUTTON") {
        let li = event.target.parentElement;
        li.remove();
    }
});
//     for(let deleteBtn of deleteBtns) {
//         deleteBtn.addEventListener("click", deleteTask);
//     }
// function deleteTask() {
//     let li = this.parentElement;
//     li.remove();
// }
// ;