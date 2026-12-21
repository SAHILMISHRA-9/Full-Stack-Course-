// console.log('First');
// setTimeout(()=>console.log('Third'),0);
// Promise.resolve().then(()=>console.log('Second'));
// console.log('Fourth')

// const { resolve } = require('dns');
// const { fchmodSync, futimesSync } = require('fs');
// const { useEffect } = require('react');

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


// async function fetchUserData() {
//     try{
//         const response=await fetch('https://api.example.com/users/1')
//         if(!response.ok){
//             throw new Error(`HTTP error: ${response.status}`)
//         }
//         const user=await response.json();
//         console.log(`User data:`,user);
//         return user;
//     }catch(error){
//         console.error('Error fetching user data:',error);
//         throw error;
//     }
// }

// fetchUserData().catch(error=>{
//     console.log('Caught outside of async function:',error.message)
// })


// function fetchData(id){
//     return new Promise(resolve=>{
//         setTimeout(()=> resolve(`Data for ID ${id}`),1000)
//     });
// }

// // Seqential Operation
// async function fetchSeqential() {
//     console.time('Sequential');
//     const data1=await fetchData(1);
//     const data2=await fetchData(2);
//     const data3=await fetchData(3);
//     console.timeEnd('seqential');
//     return [data1,data2,data3];
// }

// // Parallel Operation

// async function fetchParallel() {
//     console.time('parallel')
//     const results=await Promise.all([
//         fetchData(1),
//         fetchData(2),
//         fetchData(3)
//     ]);
//     console.timeEnd('parallel')
//     return results;
// }

// async function runDemo(){
//     console.log('Running sequentially...');
//     const seqResults=await fetchSeqential();
//     console.log(seqResults);

//     console.log('\nRunning in parallel...')
//     const parResults=await fetchParallel();
//     console.log(parResults);
// }

// runDemo();


// function getUser(userId,callback){
//     setTimeout(()=>{
//         callback(null,{id:userId,name:'John'});
//     },1000);
// }

// function getUserPosts(user,callback){
//     setTimeout(()=>{
//         callback(null,['Post 1','Post 2']);
//     },1000);
// }

// getUser(1,(error,user)=>{
//     if(error){
//         console.error(error);
//         return
//     }
//     console.log('User:',user);

//     getUserPosts(user,(error,posts)=>{
//         if(error){
//             console.error(error);
//             return;
//         }
//         console.log('Posts:',posts);
//     })
// })


// function getUserPromise(userId){
//     return new Promise(resolve=>{
//         setTimeout(()=>{
//             resolve({id:userId,name:'John'});
//         },1000);
//     })
// }

// function getUserPosts(user){
//     return new Promise(resolve=>{
//         setTimeout(()=>{
//             resolve(['Post 1','Post 2'])
//         },1000)
//     })
// }

// getUserPromise(1)
//     .then(user=>{
//         console.log('User',user);
//         return getUserPostsPromise(user);
//     })
//     .then(posts=>{
//         console.log('Posts:',posts);
//     })
//     .catch(error=>{
//         console.log(error)
//     })


async function getUserAndPosts() {
    try{
        const user=await getUserPromise(1);
        console.log('User:',user);

        const posts=await getUserPostsPromise(user);    
        console.log('Posts:',posts);
    }catch(error){
        console.error(error);
    }
}

getUserAndPosts();