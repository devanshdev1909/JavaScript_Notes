let url = "https://dog.ceo/api/breeds/image/random";

let btn = document.querySelector("button");

btn.addEventListener("click",async () =>{
    let link = await getlink();
    let dog = document.getElementById("dog");
    dog.setAttribute("src", link);
})

async function getlink() {
    try{
        let res = await axios.get(url); 
        let link = res.data.message;
        return link;
    }
    catch(error){
        console.log("error:" + error);
    }
}

getlink();