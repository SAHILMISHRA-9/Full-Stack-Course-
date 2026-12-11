// export default function Football(){
//     const shoot=(a)=>{
//         alert(a);
//     }
//     return(
//         <button onClick={()=> shoot("Goal")}>Take the shot!</button>
//     )
// }

export default function Football(){
    const shoot=(a,b)=>{
        alert(b.type);
    }
    return(
        <button onClick={(event)=> shoot("Goal",event)}>Take the shot</button>
    )
}