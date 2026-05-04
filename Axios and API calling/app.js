// let url ="https://catfact.ninja/fact";

// async function getfact(){
//     try{
//         let res1 = await fetch(url);
//         console.log(res1);
//         let data1 = await res1.json();
//         console.log(data1);
//         console.log(data1.fact);
//         console.log(data1.length)    

//         let res2 = await fetch(url);
//         console.log(res2);
//         let data2 = await res2.json();
//         console.log(data2);
//         console.log(data2.fact);
//         console.log(data2.length)   
//     }
//     catch(error){
//         console.log("error" + error)
//     }
//     console.log("hello Kitty")
// }
// getfact();

let url ="https://catfact.ninja/fact";
let btn = document.querySelector("button");
let p = document.querySelector("p");

btn.addEventListener("click", async () => {
    let fact = await getfact();
    p.innerHTML= fact;
    console.log("fact generated");
});

async function getfact(){
    try{
        let res = await axios.get(url);//using axios 
        let data = await res.data;
        return data.fact;
    }
    catch(error){
        console.log("error" + error)
        return "No FACT found"
    }
}