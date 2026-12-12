// function fetchFruitData(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve(['Apple','Banana','Cherry'])
//         },2000);
//     })
// }

// let fruitResources={
//     data:null,
//     read(){
//         if(this.data!==null) return this.data;
//         throw fetchFruitData().then(result => this.data=result);
//     }
// }
// export default function Fruits(){
//     const fruits=fruitResources.read();
//     return(
//         <>
//             <h2>My Favorite Fruits</h2>
//             <ul>
//                 {fruits.map((fruit,index)=>(
//                     <li key={index}>{fruit}</li>
//                 ))}
//             </ul>
//         </>
//     )
// }


// export default function Fruits(){
//     const fruits=['Apple','Banana','Cherry'];
//     return(
//         <>
//             <h2>My Favorite fruits</h2>
//             <ul>
//                 {fruits.map((fruits,index)=>(
//                     <li key={index}>{fruits}</li>
//                 ))}
//             </ul>
//         </>
//     )
// }

