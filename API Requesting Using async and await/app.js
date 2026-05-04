// let url ="https://catfact.ninja/fact";

// fetch(url) 
//     .then((res) =>{
//         console.log(res)
//         return res.json()
//     })
//     .then((data1)=>{
//         console.log(data1);//to access data
//         console.log(data1.fact) // to access fact of data
//         return fetch(url)  
//     })
//     .then((res) => { //for multiple requessting
//         console.log(res)
//         return res.json();
//     })
//     .then((data2) =>{
//         console.log(data2);
//         console.log(data2.fact);
//     })

//     .catch((err)=>{
//         console.log("ERROR -", err)
//     });

// console.log("it will execute first because api calling takes some time and it was runing in backend and when it responce come it will execute. ")


let url ="https://catfact.ninja/fact";

async function getfact(){
    try{
        let res1 = await fetch(url);
        console.log(res1);
        let data1 = await res1.json();
        console.log(data1);
        console.log(data1.fact);
        console.log(data1.length)    

        let res2 = await fetch(url);
        console.log(res2);
        let data2 = await res2.json();
        console.log(data2);
        console.log(data2.fact);
        console.log(data2.length)   
    }
    catch(error){
        console.log("error" + error)
    }
    console.log("hello Kitty")
}
getfact();