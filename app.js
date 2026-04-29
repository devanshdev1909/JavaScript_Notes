let btn = document.querySelector("button"); // random color code
btn.addEventListener("click", genratecolor);

function genratecolor(){
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    let rgb = `RGB(${r},${g},${b})`;
    let box = document.querySelector("#box");
    box.style.backgroundColor = rgb;
    let h1 = document.querySelector("h1");
    h1.innerText = rgb;
}
