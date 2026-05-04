let btns =document.querySelectorAll("button");
for(btn of btns){
    btn.addEventListener("click", sayHello);
    btn.addEventListener("click", sayclickfast);
    btn.addEventListener("mouseenter", sayclickfast);
};
function sayHello(){
    alert("Hello User");
}
function sayclickfast(){
    console.log("just trying to click");
}
