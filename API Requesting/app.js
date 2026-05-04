let url ="https://catfact.ninja/fact";

fetch(url) 
    .then((res) =>{
        console.log(res)
        return res.json()
    })
    .then((data1)=>{
        console.log(data1);//to access data
        console.log(data1.fact) // to access fact of data
        return fetch(url)  
    })
    .then((res) => { //for multiple requessting
        console.log(res)
        return res.json();
    })
    .then((data2) =>{
        console.log(data2);
        console.log(data2.fact);
    })

    .catch((err)=>{
        console.log("ERROR -", err)
    });

console.log("it will execute first because api calling takes some time and it was runing in backend and when will api responce come it will execute. ")
// its working as asyncronous.