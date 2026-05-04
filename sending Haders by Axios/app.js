 let url = "https://icanhazdadjoke.com/"

let btn = document.querySelector("button");
let p = document.querySelector("p");

btn.addEventListener("click", async () => {
    let joke = await getJoke();
    p.innerHTML= joke;
    console.log("joke generated");
});

async function getJoke(){
    try{
        const config = { headers: {Accept : "application/json"} } // creating header
        let res = await axios.get(url, config );//config should be pass as a 2nd argument
        return res.data.joke;
    }
    catch(error){
        console.log("error" + error)
        return "No FACT found"
    }
}