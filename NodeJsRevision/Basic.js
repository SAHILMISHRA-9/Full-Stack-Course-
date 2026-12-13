// Variable and Function

/*
let name='Sahil';
const version=21;

function greet(user){
    return `Hello ${user}, Good Morning!`
}

const add=(a,b)=>a+b;

console.log(greet('Sahil'));
console.log(add(5,3));

*/

// Objects and Array

/*
// Object
const user={
    name:'Sahil',
    age:22,
    greet(){
        console.log(`Hi I am ${this.name}`)
    }
};

// Array

const colors=['red','blue','green','yellow'];

console.log(user.greet);
colors.forEach(color=>console.log(color));
const length=colors.map(color=>color.length);
console.log(user.name);
*/

// Asynchronous Javascript

/*
// Callback
function fetchData(callback){
    setTimeout(()=>{
        callback('Data recieved');
    },1000);
}

// Promise
const fetchDataPromise = ()=>{
    return new Promise((resolve)=>{
        setTimeout(()=> resolve('Promise resolved!'),1000);
    });
}

// Async/Await
async function getData() {
    const result=await fetchDataPromise();
    console.log(result)
}

getData();

*/


// // Node.js
// global.mylet=42;
// console.log(global.mylet);

// // Browser
// window.mylet=42;
// console.log(window.mylet);


// File Acess
// const fs=require('fs')

// fs.readFile('myfile.txt','utf8',(err,data)=>{
//     if(err) throw err;
//     console.log(data);
// })

// Http request

// const http=require('http')
// http.createServer('http.example.com',res=>{
//     let data='';
//     res.on('data',chunk=>data+=chunk);
//     res.on('end',()=>console.log(data));
// })


// const fs=require('fs')

// fs.readFile('myFile.txt','utf8',(err,data)=>{
//     if(err) throw err;
//     console.log(data);
// });


// const http=require('http')

// http.createServer('https//example.com',res=>{
//     let data='';
//     res.on('data',chunk=>data=+chunk);
//     res.on('end',()=>console.log(data));
// });