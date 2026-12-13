// import { useRef } from "react";

// export default function App(){
//   const inputElement=useRef()

//   const focusInput=()=>{
//     inputElement.current.focus();
//   }

//   return(
//     <>
//       <input type="text" ref={inputElement}/>
//       <button onClick={focusInput}>Focus Input</button>
//     </>
//   )
// }
import { useEffect, useRef, useState } from "react";

export default function App(){
  const [inputValue, setInputValue]=useState("");
  const [previousValue, setPreviousValue]=useState("")
  const previousInputValue=useRef("")

  useEffect(()=>{
    setPreviousValue(previousInputValue.current)
    previousInputValue.current=inputValue;
  },[inputValue])

  return(
    <>
      <input type="text" value={inputValue} onChange={(e)=> setInputValue(e.target.value)}/>
      <h2>Current Value: {inputValue}</h2>
      <h2>Previous Value: {previousValue}</h2>
      {/* <button onClick={focusInput}>Focus Input</button> */}
    </>
  )
}






































// import { useState } from "react";

// export default function App(){
//   const [color,setColor]=useState("red");

//   return(
//     <>
//       <h1>My favorite color is {color}</h1>
//       <button
//         type="button"
//         onClick={()=>setColor("pink")}>
//         Pink
//       </button>
//       <button
//         type="button"
//         onClick={()=>setColor("blue")}>
//         Blue
//       </button>
//       <button
//         type="button"
//         onClick={()=>setColor("green")}>
//         Green
//       </button>
//       <button
//         type="button"
//         onClick={()=>setColor("red")}>
//         Red
//       </button>
//     </>
//   )
// }


// import { useState,useEffect } from "react";

// export default function App(){
//   const [count,setCount]=useState(0);
//   const [calculation,setCalculation]=useState(0);

//   useEffect(()=>{
//     let timer=setTimeout(()=>{
//       setCount((count)=>count+1)
//     },1000);
//     return ()=>clearTimeout(timer)
//   },[]);
//   // return <h1>I have rendered {count} times!</h1>
//   return(
//     <>
//       <p>Count: {count}</p>
//       <button onClick={()=> setCount((c)=>c+1)}>+</button>
//       <p>Calculation: {calculation}</p>
//     </>
//   )
// }


// import { useState } from "react";

// function Component1(){
//   const [user, setUser]=useState("Linus");

//   return(
//     <>
//       <h1>{`Hello ${user}!`}</h1>
//       <Component2 user={user} />
//     </>
//   )
// }

// function Component2({user}){
//   return(
//     <>
//       <h1>Component 2</h1>
//       <Component3 user={user} />
//     </>
//   )
// }

// function Component3({user}){
//   return(
//     <>
//       <h1>Component 3</h1>
//       <h2>{`Hello ${user} again!`}</h2>
//     </>
//   )
// }

// export default function App(){
//   return(
//     <Component1 />
//   )
// }


// import { useState,createContext, useContext } from "react";

// const UserContext=createContext();

// function Component1(){
//   const [user, setUser]=useState("Linus");

//   return(
//     <UserContext.Provider value={user}>
//       <h1>{`Hello ${user}!`}</h1>
//       <Component2 />
//     </UserContext.Provider>
//   )
// }

// function Component2(){
//   return(
//     <>
//       <h1>Component 2</h1>
//       <Component3 />
//     </>
//   )
// }

// function Component3(){
//   const user=useContext(UserContext)
//   return(
//     <>
//       <h1>Component 3</h1>
//       <h2>{`Hello ${user} again!`}</h2>
//     </>
//   )
// }

// export default function App(){
//   return(
//     <Component1 />
//   )
// }







// function withBorder(WrapperComponent){
//   return function NewComponent(props){
//     return(
//       <div style={{border: '2px solid blue', padding: '10px'}}>
//         <WrapperComponent {...props}/>
//       </div>
//     )
//   }
// }

// function Greeting({name}){
//   return <h1>Hello, {name}!</h1>
// }

// const GreetingWithBorder=withBorder(Greeting)

// export default function App(){
//   return(
//     <div>
//       <Greeting name="John"/>
//       <GreetingWithBorder name="Jane"/>
//     </div>
//   )
// }

// import {createRoot} from 'react-dom/client'
// import './MyStyle.scss'

// export default function App(){
//   return(
//     <>
//       <h1>My Header 1</h1>
//       <h2>My Header 2</h2>
//       <h3>My Header 3</h3>
//     </>
    
//   )
// }


// import { useState, useTransition } from "react";

// export default function App(){
//   const [text, setText]=useState("");
//   const [results, setResult]=useState("")
//   const [isPending, startTransition]=useTransition();

//   const handleChange = (e) =>{
//     setText(e.target.value)
//     startTransition(()=>{
//       setResult(e.target.value)
//     })
//   }

//   return(
//     <div>
//       <input value={text} onChange={handleChange}/>
//       {isPending ? (
//         <p>Loading...</p>
//       ):(
//         <p>Search Result for {results}</p>
//       )}
//     </div>
//   )
// }



// import { useState, useTransition } from 'react';

// function SearchResults({ query }) {
//   // Simulate slow search results
//   const items = [];
//   if (query) {
//     for (let i = 0; i < 1000; i++) {
//       items.push(<li key={i}>Result for {query} - {i}</li>);
//     }
//   }
//   return <ul>{items}</ul>;
// }

// export default function App() {
//   const [input, setInput] = useState('');
//   const [query, setQuery] = useState('');
//   const [isPending, startTransition] = useTransition();

//   const handleChange = (e) => {
//     // Urgent: Update input field
//     setInput(e.target.value);
    
//     // Non-urgent: Update search results
//     startTransition(() => {
//       setQuery(e.target.value);
//     });
//   };

//   return (
//     <div>
//       <input 
//         type="text" 
//         value={input} 
//         onChange={handleChange} 
//         placeholder="Type to search..."
//       />
//       {isPending && <p>Loading results...</p>}
//       <SearchResults query={query} />
//     </div>
//   );
// }


// import { forwardRef, useRef } from 'react';

// const MyInput = forwardRef((props, ref) => (
//   <input ref={ref} {...props} />
// ));

// export default function App() {
//   const inputRef = useRef();

//   const focusInput = () => {
//     inputRef.current.focus();
//   };

//   return (
//     <div>
//       <MyInput ref={inputRef} placeholder="Type here..." />
//       <button onClick={focusInput}>Focus Input</button>
//     </div>
//   );
// }



















// import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';

// function Info() {
//   const { firstname } = useParams();
//   return <h1>Hello, {firstname}!</h1>;
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <nav>
//         <Link to="/customer/Emil">Emil</Link> | 
//         <Link to="/customer/Tobias">Tobias</Link> |
//         <Link to="/customer/Linus">Linus</Link>
//       </nav>

//       <Routes>
//         <Route path="/customer/:firstname" element={<Info />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }


// import styled from 'styled-components';

// const MyHeader=styled.h1`
//     padding:10px 20px;
//     background-color:#007bff;
//     color:white;
//   `;

// export default function App(){
//   return(
//     <>
//       <MyHeader>Welcome!</MyHeader>
//     </>
//   )
// }
// import {BrowserRouter, Routes, Route} from 'react-router-dom';
// import { Link } from 'react-router-dom';

// function Home(){
//   return <h1>Home Page</h1>
// }
// function About(){
//   return <h1>About Page</h1>
// }
// function Contact(){
//   return <h1>Contact page</h1>
// }

// export default function App(){
//   return(
//   <BrowserRouter>
//     {/* Navigation */}
//     <nav>
//       <Link to="/">Home</Link> |{" "}
//       <Link to="/about">About</Link> |{" "}
//       <Link to="/contact">COntact</Link>
//     </nav>

//     {/* Routes */}
//     <Routes>
//       <Route path='/' element={<Home />}/>
//       <Route path='/about' element={<About />}/>
//       <Route path='contact' element={<Contact />}/>
//     </Routes>
//   </BrowserRouter>
//   )
// }




// import {BrowserRouter, Routes, Route, Link, Outlet} from 'react-router-dom';

// function Home(){
//   return <h1>Home Page</h1>
// }

// function Products(){
//   return(
//     <div>
//       <h1>Products Page</h1>
//       <nav style={{marginBottom: '20px'}}>
//         <Link to="/products/car">Car</Link>
//         <Link to="/products/bike">Bikes</Link>
//       </nav>
//       <Outlet />
//     </div>
//   )
// }

// function CarProducts(){
//   return(
//     <div>
//       <h2>Cars</h2>
//       <ul>
//         <li>Audi</li>
//         <li>BMW</li>
//         <li>Volvo</li>
//       </ul>
//     </div>
//   )
// }

// function BikeProducts(){
//   return(
//     <div>
//       <h2>Bikes</h2>
//       <ul>
//         <li>Yamaha</li>
//         <li>Suzuki</li>
//         <li>Honda</li>
//       </ul>
//     </div>
//   )
// }

// function Contact(){
//   return <h1>Contact Page</h1>
// }
// export default function App(){
//   return(
//     <BrowserRouter>
//       {/* Navigation */}
//       <nav>
//         <Link to="/">Home</Link> |{" "}
//         <Link to="/products">Products</Link> |{" "}
//         <Link to="/contact">Contact</Link>
//       </nav>

//       {/* Routers */}
//       <Routes>
//         <Route path="/" element={<Home />}/>
//         <Route path='/products' element={<Products />}>
//           <Route path="car" element={<BikeProducts />}/>
//           <Route path="bike" element={<CarProducts />}/>
//         </Route>
//         <Route path='/contact' element={<Contact />}/>
//       </Routes>
//     </BrowserRouter>
//   )
// }

// import {BrowserRouter, Routes, Route, NavLink, Outlet} from 'react-router-dom';

// const NavLinkStyles=({isActive})=>({
//   color:isActive? '#007bff' : '#333',
//   textDecoration: isActive ? 'none': 'underline',
//   fontWeight: isActive ? 'bold' : 'normal',
//   padding: '5px 10px'
// })

// function Home(){
//   return <h1>Home Page</h1>
// }

// function About(){
//   return <h1>About Page</h1>
// }

// function Contact(){
//   return <h1>Contact Page</h1>
// }

// export default function App(){
//   return(
//     <BrowserRouter>
//       {/* Navigation */}
//       <nav style={{marginBottom: '20px'}}>
//         <NavLink to="/" style={NavLinkStyles}>Home</NavLink> |{" "}
//         <NavLink to="/about" style={NavLinkStyles}>About</NavLink> |{" "}
//         <NavLink to="/contact" style={NavLinkStyles}>Contact</NavLink>
//       </nav>

//       {/* Routers */}
//       <Routes>
//         <Route path="/" element={<Home />}/>
//         <Route path='/about' element={<About /> }/>
//         <Route path='/contact' element={<Contact />}/>
//       </Routes>
//     </BrowserRouter>
//   )
// }

















// export default function App(){
//   return(
//     <BrowserRouter></BrowserRouter>
//   )
// }

































// import styles from './components/Buttons/button.module.css'

// export default function App(){
//   return(
//     <div>
//       {/* <button className={`${styles.mybutton} ${styles.primary}`}> */}
//       <button className={styles.primary}>
//         My Primary button
//       </button>
//       <button className={styles.secondary}>
//         My Secondary button
//       </button>
//     </div>
//   )
// }


// import styles from './components/Buttons/button.module.css'


// export default function App(){
//   return(
//     <div>
//       <h1 className="myheader">MY header</h1>
//       <p className={styles.myparagraph}>
//         My paragraph
//       </p>
//     </div>
//   )
// }

















// export default function App(){
//     return(
//       <>
//         <h1 style={{color: "red"}}>Hello Styles</h1>
//         <p>Add a little style</p>
//       </>
//     )
// }


// export default function App(){
//   const myStyles={
//     color:"white",
//     backgroundColor:"Red",
//     padding:"10px",
//     fontFamily:"Sans-Serif"
//   }
//   return(
//     <>  
//       <h1 style={myStyles}>Hello Styles</h1>
//       <p>Add a little style!</p>
//     </>
//   )
// }
// import './index.css'
// import './index.css'
// import styles from './index.module.css'

// export default function App(){
//   // const myStyles={
//   //   color:"white",
//   //   backgroundColor:"Red",
//   //   padding:"20px",
//   //   fontFamily:"Sans-Serif"
//   // }
//   return(
//     <>
//       {/* <h1 style={myStyles}>My header</h1> */}
//       {/* <h1 className="bigred">My header</h1> */}
//       <h1 className={styles.bigred}>My header</h1>
//       <p>My para</p>
//     </>
//   )
// }
























// import { useState } from "react";
// import { Suspense, lazy } from "react";

// const Header=lazy(()=> import('./components/Header'));
// const Content=lazy(()=> import('./components/Content'))
// const Sidebar=lazy(()=> import('./components/Sidebar'))

// export default function App(){
//   return(
//     <div>
//       <Suspense fallback={<div>Loading..</div>}>
//         <Header />
//         <div style={{display: 'flex'}}>
//           <Sidebar />
//           <Content />
//         </div>
//       </Suspense>
//     </div>
//   );
// }











// import { useState } from "react";

// export default function App(){
//   const [selectedfruit, setSelectedFruit]=useState('banana')

//   const handleChange=(event)=>{
//     setSelectedFruit(event.target.value);
//   }
//   const handleSubmit=(event)=>{
//     alert(`Your favorite fruit is ${selectedfruit}`)
//     event.preventDefault();
//   }

//   return(
//     <form onSubmit={handleSubmit}>
//       <p>Select your favourite fruit:</p>
//       <label>
//         <input
//           type="radio"
//           name="fruit"
//           value="apple"
//           checked={selectedfruit=='apple'}
//           onChange={handleChange}
//         /> Apple
//       </label>
//       <br />
//       <label>
//         <input
//           type="radio"
//           name="fruit"
//           value='banana'
//           checked={selectedfruit==='banana'}
//           onChange={handleChange}
//         />Banana
//       </label>
//       <br />
//       <label>
//         <input  
//           type="radio"
//           name="fruit"
//           value="cherry"
//           checked={selectedfruit=== 'cherry'}
//           onChange={handleChange}
//         /> Cherry
//       </label>
//       <br />
//       <button type="submit">Submit</button>
//     </form>
//   )
// }

// import {createPortal} from 'react-dom';
// export default function App(){
//   return createPortal(
//     <div>
//       Welcome
//     </div>,
//     document.body
//   );
// }


// import { Suspense ,lazy} from "react";
// // import Fruits from "./components/Fruits";

// const Fruits=lazy(()=> import('./components/Fruits'))

// export default function App(){
//   return(
//     <div>
//       <Suspense fallback={<div>Loading...</div>}>
//         <Fruits />
//       </Suspense>
//     </div>
//   )
// }
























































// import { useState } from "react";

// export default function App(){
//   // const [inputs, setInputs]=useState({});
//   const [inputs, setInputs]=({
//     firstname: 'John',
//     lastname: 'Doe'
//   })

//   const handleChange=(e)=>{
//     const name=e.target.name;
//     const value=e.target.value;
//     setInputs(values => ({...values,[name]:value}))
//   }

//   return(
//     <form>
//       <label>First name:
//         <input
//           type="text"
//           name="firstname"
//           value={inputs.firstname}
//           onChange={handleChange}
//         />
//       </label>
//       <label>Last name:
//         <input
//           type="text"
//           name="lastname"
//           value={inputs.lastname}
//           onChange={handleChange}
//         />
//       </label>
//       <p>Current values: {inputs.firstname} {inputs.lastname}</p>
//     </form>
//   )
// }


// import { useState } from "react";

// export default function App(){
//   const [inputs, setInputs]=useState({})

//   const handleChange=(e)=>{
//     const target=e.target
//     const name=target.name
//     const value=target.type=== 'checkbox'? target.checked : target.value
//     setInputs(values=> ({...values,[name]:value}))
//   }

//   const handleSubmit=(event)=>{
//     let fillings='';
//     if(inputs.tomato) fillings+='tomato';
//     if(inputs.onion){
//       if(inputs.tomato) fillings+=' and ';
//       fillings+='onion';
//     }
//     if(fillings== '') fillings='no fillings'
//     alert(`${inputs.firstname} wants a burger with ${fillings}`)
//     event.preventDefault();
//   }

//   return(
//     <form onSubmit={handleSubmit}>
//       <label>My name is
//         <input
//           type="text"
//           name="firstname"
//           onChange={handleChange}
//         />
//       </label>

//       <p>I want a burger with:</p>
//       <label>Tomato:
//         <input
//           type="checkbox"
//           name="tomato"
//           checked={inputs.tomato}
//           onChange={handleChange}
//         />
//       </label>
//       <label>Onion:
//         <input
//           type="checkbox"
//           name="onion"
//           checked={inputs.onion}
//           onChange={handleChange}
//         />
//       </label>
//       <button type="submit">Submit</button>
//     </form>
//   )
// }


// export default function App(){
//   return(
//     <form>
//       <label>Enter your name:
//         <input type="text"/>
//       </label>
//     </form>
//   )
// }


// import { useState } from "react";

// export default function App(){
//   const [name,setName]=useState("John");

//   function handleChange(e){
//     setName(e.target.value);
//   }

//   return(
//     <form>
//       <label>Enter your name:
//         <input 
//           type="text"
//           value={name}
//           onChange={handleChange}
//         />
//       </label>
//       <p>Current Value: {name}</p>
//     </form>
//   )
// }


// import { use, useState } from "react";

// export default function App(){
//   const [name, setName]=useState("")

//   function handleChange(e){
//     setName(e.target.value)
//   }

//   return(
//     <form>
//       <label>Enter your name:
//         <input
//           type="text"
//           value={name}
//           onChange={handleChange}
//         />
//       </label>
//       <input type="submit"/>
//     </form>
//   )
// }


// import { useState } from "react";

// export default function App(){
//   const [mytxt, setMytxt]=useState("")

//   function handleChange(e){
//     setMytxt(e.target.value);
//   }

//   return(
//     <form>
//       <label>Enter your name:
//         <textarea
//           value={mytxt}
//           onChange={handleChange}
//         />
//       </label>
//       <p>Current value: {mytxt}</p>
//     </form>
//   )
// }


// import { useState } from "react";

// export default function App(){
//   const [myCar, setMyCar]=useState("Ford")

//   const handleChange = (event) =>{
//     setMyCar(event.target.value)
//   }

//   return(
//     <form>
//       <select value={myCar} onChange={handleChange}>
//         <option value="Ford">Ford</option>
//         <option value="Volvo">Volvo</option>
//         <option value="Fiat">Fiat</option>
//       </select>
//     </form>
//   )
// }











// function MissedGoal(){
//   return <h1>MISSED!</h1>;
// }
// function MadeGaol(){
//   return <h1>Goal!</h1>
// }

// export default function App(props){
//   const isGoal=props.isGoal;
//   if(isGoal){
//     return <MadeGaol />
//   }
//   return <MissedGoal />
// }


// export default function App(props){
//   return(
//     <>
//       {props.brand && <h1>My car is a {props.brand}</h1>}
//     </>
//   )
// }


// export default function App(props){
//   const isGoal=props.isGoal;
//   return(
//     <>
//       {isGoal ? <MadeGaol/> : <MissedGoal />}
//     </>
//   )
// }


// export default function App(){
//   const cars=['Ford','BMW','Audi'];
//   return(
//     <>
//       <h1>My Cars:</h1>
//       <ul>
//         {cars.map((car)=>
//           <li>I am a {car}</li>
//         )}
//       </ul>
//     </>
//   );
// }


// export default function App(){
//   const cars=[
//     {id:1001, brand:'Ford'},
//     {id:1002, brand:'BMW'},
//     {id:1003, brand:'Audi'}
//   ]
//   return(
//     <>
//       <h1>My cars:</h1>
//       <ul>
//         {cars.map((car)=> <li key={car.id}>I am a {car.brand}</li>)}
//       </ul>
//     </>
//   )
// }


// export default function App(){
//   const cars=['ford','BMW','Audi'];
//   return(
//     <>
//       <h1>My Cars:</h1>
//       <ul>
//         {cars.map((car,index)=> <li key={index}>I am a {car}</li>)}
//       </ul>
//     </>
//   )
// }
























// export default function App(props){
//   return(
//     <h2>I am a {props.brand}</h2>
//   )
// }

// import Daughter from "./components/Daughter";
// import Football from "./components/Football";
// import Shoot from "./components/Football";
// import Son from "./components/Son";

// import Car from "./components/vehicle";

// the props can be named anything as you want


// export default function App(props){
//   return(
//     <h1>I am a {props.color} {props.brand} {props.model} of {props.year}</h1>
//   )
// }

// export default function App(props){
//   return(
//     <>
//       <h2>My {props.carinfo.name} {props.carinfo.model}!</h2>
//     </>
//   )
// }

// export default function App(props){
//   return(
//     <h2>My car is a {props.carinfo[0]} {props.carinfo[1]}!</h2>
//   )
// }




// export default function App(){
//   return(
//     <>
//       <h1>Who lives in my garage?</h1>
//       <Car brand="Ford"/>
//     </>
//   )
// }


// export default function App({color}){
//   return(
//     <h1>The color of car is {color}</h1>
//   )
// }


// export default function App(porps){
//   const {brand,model}=porps;
//   return(
//     <h1>I love my {brand} {model}</h1>
//   )
// }


// export default function App({color,brand,...rest}){
//   return(
//     <h2>My {brand} {rest.model} is {color}</h2>
//   )
// }


// export default function App({color="blue",brand}){
//   return(
//     <h2>My {color} {brand}!</h2>
//   )
// }


// export default function App(){
//   return(
//     <div>
//       <h1>My two children</h1>
//       <Son>
//         <p>This was written in the Parent component,
//           but displayed as a part of the son component
//         </p>
//       </Son>
//       <Daughter>
//         <p>This was written in the Parent component but displayed as a part of the Daughter component</p>
//       </Daughter>
//     </div>
//   )
// }


// export default function App(){
//   return(
//     <Football></Football>
//   )
// }





// import Car from "./components/vehicle";

// export default function App(){
//   return(
//     <>
//       <Car/>
//     </>
//   )
// }


// import React from "react"
// export default class Car extends React.Component{
//   constructor(){
//     super();
//     this.state={color: "red"};
//   }
//   render(){
//     return <h2>Hi, I am a {this.state.color} Car!</h2>
//   }
// }

// const myElement=<h1>I love JSX! and my solving is {5+5}</h1>;

// const myElement=(
//   <ul>
//     <li>Apples</li>
//     <li>Bananas</li>
//     <li>Cherries</li>
//   </ul>
// )

// const myElement=(
//   <div>
//     <p>This is the first para</p>
//     <p>This is the second para</p>
//   </div>
// )

// const myElement=(
//   <>
//     <p>This is the first para</p>
//     <p>This is the second para</p>
//   </>
// )

// const myElement=<input type="text" />

// const myElement=<h1 className="myclass">Hello World</h1>

// const myElement=<h1>Hello {/*Wonderful*/} World</h1>

// const brand="Ford";
// const model="Mustang";
// const myElement=(
//   <>
//     <h2>My Car</h2>
//     <p>It is a {218*1.36} horsepower.</p>
//   </>
// )

// function ktwohp(kw){
//   return kw*1.36
// }

// export default function App(){
//   // const hp=218*1.36
//   return(
//     <>
//       <h1>My car</h1>
//       <p>It has {ktwohp(218)} horsepower</p>
//     </>
//   );
// }


// export default function App(){
//   const myobj={
//     name: "Fiat",
//     model: "506",
//     color: "white"
//   };
//   return(
//     <>
//       <h1>My car is a {myobj.color} {myobj.name} {myobj.model}</h1>
//     </>
//   )
// }

// export default function App(){
//   const x="myclass"
//   return(
//     <h1 className={x}>Hello world</h1>
//   )
// }


// export default function App(){
//   const myfunc=()=>{
//     alert('Hello World');
//   };
//   return(
//     <button onClick={myfunc} disabled={false}>Click me</button>
//   )
// }


// export default function App(){
//   const myStyles={
//     color:"red",
//     fontSize:"20px",
//     backgroundColor: "lightyellow",
//     // styles are stored in a object and are written in a camel case
//   }

//   return(
//     <>
//       <h1 style={myStyles}>My Car</h1>
//     </>
//   )
// }


// export default function App(){
//   const x=12;
//   let y="Apple";
//   if(x<10){
//     y="banana";
//   }
//   return(
//     <h1>{y}</h1>
//   )
// }

// export default function App(){
//   const x=5;
//   return(
//     <h1>{x<10? "banana":"Apple"}</h1>
//   )
// }


// export default function App(){
//   return(
//     <h2>Hi, I am a Car!</h2>
//   )
// }

// export default function App(props){
//   return(
//     <h2>I am a {props.color} Car!</h2>
//   );
// }

// function Car(){
//   return(
//     <h2>I am a Car</h2>
//   )
// }
// function Car(props){
//   return(
//     <h2>I am a {props.brand}!</h2>
//   )
// }
// export default function Garage(){
//   return(
//     <>
//       <h1>Who lives in my Garage?</h1>
//       <Car brand="Ford"/>
//       <Car brand="BMW"/>
//     </>
//   )
// }




// // import {useState} from 'react-dom/client'

// export default function App(){
//   // const fruitlist=['apple','banana','cherry'];

//   //   return(
//   //     <ul>
//   //       {fruitlist.map(fruit =>
//   //         <li key={fruit}>{fruit}</li>
//   //       )}
//   //     </ul>
//   //   )

//   // const users=[
//   //   { id: 1, name: 'John', age: 30},
//   //   { id: 2, name: 'Jane', age: 25},
//   //   { id: 3, name: 'Bob', age: 35},
//   // ]

//   // return(
//   //   <ul>
//   //     {users.map(user =>
//   //       <li key={user.id}>{user.name} is {user.age} years old</li>
//   //     )}
//   //   </ul>
//   // )

//   // const fruitList=['apple','banana','cherry']

//   // return(
//   //   <ul>
//   //     {fruitList.map((fruit, index, array)=>
//   //       <li key={fruit}>
//   //         Name: {fruit}, Index: {index}, Array: {array}
//   //       </li>
//   //     )}
//   //   </ul>
//   // )

//   // const [count,setCount]=useState(0);
//   // <button onClick={()=> setCount(count+1)}>
//   //   Count: {count}
//   // </button>

//   // const numberOne=[1,2,3];
//   // const numberTwo=[4,5,6];
//   // const combined=[...numberOne,...numberTwo];

//   // return(
//   //   <h1>{combined}</h1>
//   // )


// }












// // import { useState } from 'react'
// // import heroImg from './assets/hero.png'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from './assets/vite.svg'
// // import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <section id="center">
// //         <div className="hero">
// //           <img src={heroImg} className="base" width="170" height="179" alt="" />
// //           <img src={reactLogo} className="framework" alt="React logo" />
// //           <img src={viteLogo} className="vite" alt="Vite logo" />
// //         </div>
// //         <div>
// //           <h1>Get started</h1>
// //           <p>
// //             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
// //           </p>
// //         </div>
// //         <button
// //           type="button"
// //           className="counter"
// //           onClick={() => setCount((count) => count + 1)}
// //         >
// //           Count is {count}
// //         </button>
// //       </section>

// //       <div className="ticks"></div>

// //       <section id="next-steps">
// //         <div id="docs">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#documentation-icon"></use>
// //           </svg>
// //           <h2>Documentation</h2>
// //           <p>Your questions, answered</p>
// //           <ul>
// //             <li>
// //               <a href="https://vite.dev/" target="_blank">
// //                 <img className="logo" src={viteLogo} alt="" />
// //                 Explore Vite
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://react.dev/" target="_blank">
// //                 <img className="button-icon" src={reactLogo} alt="" />
// //                 Learn more
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //         <div id="social">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#social-icon"></use>
// //           </svg>
// //           <h2>Connect with us</h2>
// //           <p>Join the Vite community</p>
// //           <ul>
// //             <li>
// //               <a href="https://github.com/vitejs/vite" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#github-icon"></use>
// //                 </svg>
// //                 GitHub
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://chat.vite.dev/" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#discord-icon"></use>
// //                 </svg>
// //                 Discord
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://x.com/vite_js" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#x-icon"></use>
// //                 </svg>
// //                 X.com
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://bsky.app/profile/vite.dev" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#bluesky-icon"></use>
// //                 </svg>
// //                 Bluesky
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //       </section>

// //       <div className="ticks"></div>
// //       <section id="spacer"></section>
// //     </>
// //   )
// // }

// // export default App
