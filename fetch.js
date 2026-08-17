// // SYNTAX :- fetch(URL)


// fetch('https://jsonplaceholder.typicode.com/users')

// // fetch() ---->sends request
// // URL ---->  API endpoint
// // returns ---> Promise



// // JASON --->JavaScript Object Notation 

// // APIs usually returns data in JASON format 

// // {
// //     "id":1,
// //     "name:""Jabi",
// //     "email:"jobin122@gmail.com"
// // }



// // GET REQUEST ----> used to retrive datat from server 

// fetch('https://jsonplaceholder.typicode.com/users')

// .then((res)=>{
//     return res.jason();

// })
// .then((data)=>{
//     console.log(data)
// });



// // READING JSON DATA -----> Response.jason() convetrts Response object into JS data 

// fetch('https://jsonplaceholder.typicode.com/posts/1')

// .then((response)=>{
//     return response.json();
// })
// .then((data)=>{
//     console.log(data.body);
// });


// // response.ok check--> used to check whether request was successfull.
// // it returns ---> true(success)/FontFaceSet(failed)

// fetch('https://jsonplaceholder.typicode.com/users')

// .then((response)=>{
//     if(response.ok){
//         return response.json();
//     }else{
//         throw new Error("Request Failed");
        
//     }
// }).then((data)=>{
//     data.forEach((i)=>{
//         console.log(i.username);
//     });
// }).catch((error)=>{
//     console.log(error);
// });



// // POST REQUEST 
// // syntax 

// // fetch(URL,{
// //     method: "POST",
// //     headers:{},

// //     body:JSON.stringify({

// //     })
// // })


// fetch("https://jsonplaceholder.typicode.com/posts",{
//     method: "POST",
//     headers:{
//         "Content-Type":"Application/json"
//     },
//     body:JSON.stringify({
//         title:"Javascript",
//         body:"Fetch API",
//         userId:3
//     })
// })

// .then((response)=>{
//     return response.json();
// })
// .then((data)=>{
//     console.log(data);
// });



// // FETCH USING ASYNC/AWAIT 

// async function getUser() {
//     try {
//         let response = await fetch("https://jsonplaceholder.typicode.com/users");
//         let data = await response.json();
//         console.log(data);

//     } catch (error) {
//         console.log(error);
        
//     }
// }
// getUser();



// async function addUser() {
//     try {
//         let response = await fetch("https://jsonplaceholder.typicode.com/posts",{
//             method : "POST",
//             headers:{
//                 "Content=Type":"application/json"
//             },
//             body:JSON.stringify({
//                 title:"Javascript",
//                 body:"Fetch API",
//                 userId:3
//             })
//         });
//         let data = await response.json();
//         console.log(data);

//     } catch (error) {
//          console.log(error);
//     }
    
// }
// addUser();

// fetch('https://jsonplaceholder.typicode.com/posts/1',{
//     method: "PUT",
//     headers: {
//         "Content-Type": "application/json"
//     },
//     body:JSON.stringify({
//         id: 1,
//         title: "Update JavaScript",
//         body: "Update Fetch API",
//         userId: 2
//     })
// })
// .then((response)=>{
//     return response.json();
// })
// .then((data)=>{
//     console.log(data);
// })


// async function update() {
//     try{
//         let response = await fetch('https://jsonplaceholder.typicode.com/posts/1',{
//             method: "PUT",
//             headers:{
//                 "Content-Type": "application/json"
//             },
//             body:JSON.stringify({
//                 id: 1,
//                 title: "Update JavaScript",
//                 body: "Update Fetch API",
//                 userId:2
//             })
//         });
//         let data = await response.json();
//         console.log(data);
//     }
//     catch(error){
//         console.log(error);
//     }
// }
// update()


// fetch('https://jsonplaceholder.typicode.com/posts/1',{
//     method: "PATCH",
//     headers: {
//         "Content-Type": "application/Json"
//     },
//     body: JSON.stringify({
//         title: "JavaScript Advanced"
//     })
// })

// .then((response)=>{
//     return response.json();

// })
// .then((data)=>{
//     console.log(data);
// })
// .catch((error)=>{
//     console.log(error);
// })

// async function update(){
//     try {
//         let respons = await fetch('https://jsonplaceholder.typicode.com/posts/1',{
//         method: "PATCH",
//         headers: {
//             "Content-Type": "application/Json"
//         },
//         body: JSON.stringify({
//             title: "JavaScript Advanced"

//         })
//     })
//     let data = await respons.json();
//     console.log(data);
//     } catch (error) {
//         console.log(error);
//     }
// }
// update()

// fetch('https://jsonplaceholder.typicode.com/posts/1',{
//     method: "DELETE"
// })
// .then((response)=>{
//     if(response.ok){
//         console.log("Post Deleted successfully");
//     }else{
//         console.log("Delete Failed");
//     }
// })
// .catch((error)=>{
//     console.log(error);
// });

async function Delete(){
    try {
        let respons = await fetch('https://jsonplaceholder.typicode.com/posts/1',{
            method: "DELETE"
        })
        if(respons.ok){
            console.log("Post Deleted successfully");
        }else{
            console.log("Delete failed");
        }
    } catch (error) {
        console.log(error);
        
    }
}
Delete()
