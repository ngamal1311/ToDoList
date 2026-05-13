let input = document.querySelector("#txt");
let btn = document.querySelector(".btn");
let unorderdList = document.querySelector(".ul");
// done
function generateli (newtask){
    let li = document.createElement("li");
    let taskDev = document.createElement("div");
    taskDev.className = "task";
    let check = document.createElement("input");
    check.type = "checkbox";
    check.className = "check-box";
    let content = document.createElement("div");
    content.className = "content";
    content.innerHTML = newtask;
    let div = document.createElement("div");
    let trash = document.createElement("div");
    trash.className = "fa-solid fa-trash";
    let edit = document.createElement("div");
    edit.className = "fa-solid fa-pen-to-square";
    taskDev.appendChild(check);
    taskDev.appendChild(content);
    div.appendChild(edit);
    div.appendChild(trash);
    taskDev.appendChild(div);
    li.appendChild(taskDev);
    return li;
}
let mode = "add";
let currentIndex;
function show (){
    unorderdList.innerHTML = ""; // delete all
    if(localStorage.getItem("tasks")){
        Tasks = JSON.parse(localStorage.getItem("tasks")); //بستدعي
        for (let i = 0; i < Tasks.length; i++){ // هعرض
            let li = generateli(Tasks[i].text);
            let check = li.querySelector(".check-box");
            check.checked = Tasks[i].done; // بيشوف الحاله
            check.onchange = function(){ // في حاله غيرت
                Tasks[i].done = check.checked;
                localStorage.setItem("tasks", JSON.stringify(Tasks));
                if (check.checked){
                  li.style.opacity = "0.5";
                }
                else {
                  li.style.opacity = "1";
                }
                show();
            }
            let trash = li.querySelector(".fa-trash");
            trash.onclick = function(){
                Tasks.splice(i, 1);
                localStorage.setItem("tasks", JSON.stringify(Tasks));
                show();
            }
            let edit = li.querySelector(".fa-pen-to-square");
            edit.onclick = function(){
                input.value = Tasks[i].text;
                mode = "edit";
                currentIndex = i;
            }
            unorderdList.appendChild(li);
        }
    }
}
let Tasks = [];
show();
btn.addEventListener("click", function(){
    let newtask = input.value;
    if(mode == "add"){
        if (newtask != ""){
        Tasks.push({
        text: newtask,
        done: false
        });
    }
    }
    else {
        Tasks[currentIndex].text = input.value;
        mode = "add";
    }
    localStorage.setItem("tasks", JSON.stringify(Tasks));
    input.value = "";
    show();
});
