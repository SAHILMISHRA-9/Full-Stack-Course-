// console.log('First');
// setTimeout(()=>console.log('Third'),0);
// Promise.resolve().then(()=>console.log('Second'));
// console.log('Fourth')

const { resolve } = require('dns');
const { fchmodSync, futimesSync } = require('fs');

// const { error } = require('console');
// const { resolve } = require('dns');
// const { response } = require('express');
// const { getCallSites } = require('util');

// async function processOrder(userId) {
//     try{
//         const user=await getUser(userId);
//         const orders=await getOrders(user.id);
//         await processOrders(orders);
//         console.log("All done!")
//     }catch(err){
//         handleErrir(err);
//     }
// }

// const myPromise=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         const success=Math.random()>0.5;

//         if(success){
//             resolve('Operation completed successfully')
//         }else{
//             reject(new Error('Operation Failed'));
//         }
//     },1000);
// });

// myPromise
//     .then(result => console.log('Success:',result))
//     .catch(error=>console.error('Error:',error.message));


// const fs=require('fs').promises;
// const promise1=Promise.resolve('First result');
// const promise2=new Promise((resolve)=> setTimeout(()=>resolve('Second result'),1000))
// const promise3=fs.readFile('myfile.txt','utf8');

// Promise.all([promise1,promise2,promise3])
//     .then(results=>{
//         console.log('Results:',results);
//     })
//     .catch(error=>{
//         console.error('Error in one of the promise:',error);
//     });


// function getUser(userId){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve({id:userId,name:'John'});
//         },1000);
//     })
// }

// function getUserPosts(user){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(['Post 1','Post 2','Post 3']);
//         },1000);
//     })
// }

// getUser(123)
//     .then(user=>{
//         console.log('User',user);
//         return getUserPosts(user)
//     })
//     .then(user=>{
//         console.log('Posts',posts);
//     })
//     .catch(error=>{
//         console.error('Error',error);
//     });



// myPromise
//     .then(
//         result=>console.log(result),
//         error=>console.log(error)
//     );

// myPromise 
//     .then(result=>console.log(result))
//     .catch(error=>console.log(error))

// myPromise
//     .then(result=>console.log(result))
//     .catch(error=>console.log(error))
//     .finally(()=> console,log('Operation completed'));

// const fs=require('fs').promises
// const promise1=Promise.resolve('First result')
// const promise2=new Promise((resolve)=> setTimeout(()=> resolve('Secobd result'),1000))
// const promise3=fs.readFile('data.txt','utf8');

// Promise.all([promise1,promise2,promise3])
//     .then(results=>{
//         console.log('Results',results);
//     })
//     .catch(error =>{
//         console.error('Error in one of the promise:',error);
//     });

// const Promise1=new Promise(resolve=> setTimeout(()=> resolve('First result'),1000));
// const Promise2=new Promise(resolve=> setTimeout(()=> resolve('First result'),1000));

// Promise.race([Promise1,Promise2])
//     .then(result=>{
//         console.log('Fastest result:',result);
//     });

// function fetchData(){
//     return new Promise((resolve,reject)=>{
//         reject(new Error('Network error'));
//     });
// }
// fetchData()
//     .then(
//         data=>console.log('Data',data),
//         error=>console.log('Error handled in then',error.message)
//     );

// fetchData()
//     .then(data=>console.log('Data',data))
//     .then(error=>console.log('Error handled in catch',error.message))


// async function getData() {
//     console.log('Starting...');
//     const result=await someAsyncOperation();
//     console.log(`Result: ${result}`);
//     return result;
// }

// function someAsyncOperation(){
//     return new Promise(resolve=>{
//         setTimeout(()=> resolve('Operation completed'),1000);
//     })
// }


// getData().then(data=> console.log('Final data',data));




// async function getData() {
//     console.log('Starting...')
//     const result=await someAsyncOperation();
//     console.log(`Result: ${result}`)
//     return result;
// }

// function someAsyncOperation(){
//     return new Promise(resolve=>{
//         setTimeout(()=> resolve('Operation completed'),1000);
//     })
// }

// getData().then(data=>console.log('Final data:',data))



// const fs=require('fs').promises;

// async function readFile() {
//     try{
//         const data=await fs.readFile('myFile.txt','utf8');
//         console.log(data);
//     }catch(error){
//         console.log('Error reading file:',error);
//     }
// }

// readFile();


async function fetchUserData() {
    try{
        const response=await fetch('https://api.example.com/users/1')
        if(!response.ok){
            throw new Error(`HTTP error: ${response.status}`)
        }
        const user=await response.json();
        console.log(`User data:`);
        return user;
    }
}