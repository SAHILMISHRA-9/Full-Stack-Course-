import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
// let x="BMW";

// let x=[1964,1965,1966]
// let y={name:"Ford", model:"Mustang"};

// const carInfo=["Ford","Mustang"];


createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App color="red"/> */}
    {/* <App brand="Ford"/> */}
    {/* <App color="red" brand="BMW" model="M5" year={1969}/> */}
    {/* <App color="red" brand={x} model="M5" year={1969}/> */}
    {/* <App years={x} carinfo={y}/> */}
    {/* <App brand="Ford" model="Mustang" color="Red" year={1969}/> */}
    {/* <App brand="Ford"/> */}
    {/* <App isGoal={true}/> */}
    {/* <App brand="Ford"/> */}
    {/* <App isGoal={true}/> */}
    <App />
  </StrictMode>
)