// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'
// import Home from "./components/Home";
// import About from "./components/About";

// import Services from "./components/Services";
// import Contact from "./components/Contact";
// import Blog from "./components/Blog";


// function App() {
  

//   return (
//     <>
//       <div className="container">
//       <div className="topbar">
//         <div className="contact_info">
//           <span> +214 123 456</span>
//           <span>contact@gmail.com</span>
//         </div>
//         <div className="social icons">
//           <span>f</span>
//           <span>a</span>
//           <span>0</span>
//           <span>.</span>
//         </div>
//       </div>
//       <nav className="navbar"></nav>
//       <div className="logo">
//         Root<span></span>
//       </div>
//       <ul className="nav_links">
//       <li className="active">Home</li>
//       <li>About</li>
//       <li>SERVICES</li>
//       <li>CONTAct</li>
//       </ul>
//       </nav>
//       <section className="hero">
//         <div className="hero_section"></div>
//       </section>
//     </div>

//     <Home/>
//     <About/>
//     <Services/>
//     <Contact/>
//     <Blog/>

//     </>
//   )
// }

// export default App



// import {useState} from "react";

// function App(){
//   const [count,setCount]=useState(0);
//   return(
//     <div>
//       <h1>Counter:{count}</h1>

//       <button onClick={()=>setCount(count+1)}>
//         Increment
//       </button>

//       <button onClick={()=>setCount(count-1)}>
//         Decrement
//       </button>
//       <button onClick={()=>setCount(0)}>
//         Reset
//       </button>
//     </div>
//   );
// }
// export default App;

// import React,{useState} from "react";
// function App(){
//   const[color,setColor]=useState("white");
//   return(
//     <div style={{backgroundColor:color,padding:"50px"}}>
//       <h1>color changing application</h1>
//       <button onClick={()=>setColor("red")}>Red</button>
//       <button onClick={()=>setColor("blue")}>blue</button>
//       <button onClick={()=>setColor("Green")}>Green</button>
      
//     </div>
//   )
// }

// export default App;

// import {useState} from "react";
// function App(){
//   const[show,setShow]=useState(false);
//   return(
//     <div>
//       <input type={show?"text":"password"}placeholder="Enter Password"/>
//       <button onClick={()=>setShow(!show)}>{show?"hide":"show"}</button>
//     </div>
//   )
// }

// export default App;


// import {useState} from "react";
// function App(){
//   const[name,setName]=useState("");
//   return(
//     <div>
//       <h2>onchange example</h2>
//       <input type="text" onChange={(e)=>{setName(e.target.value)}}placeholder="Enter Your name:"/>
//       <h3>hello {name}</h3>
//     </div>
//   );
// }

// export default App;



// import React, { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [DOB, setDOB] = useState("");
//   const [Email, setEmail] = useState("");
//   const [Address, setAddress] = useState("");

//   return (
//     <div>
//       <h2>Registration Form</h2>
//       <input type="text" onChange={(e)=>{setName(e.target.value)}}placeholder="Enter Your Name:"/>
//       <h3>Name: {name}</h3><br />
//       <input type="text" onChange={(e)=>{setDob(e.target.value)}}placeholder="Enter Your DOB:"/> 
//       <h3>DOB:{DOB}</h3><br />
//       <input type="text" onChange={(e)=>{setEmail(e.target.value)}}placeholder="Enter Your Email:"/>
//        <h3>Email:{Email}</h3><br />
//       <input type="text" onChange={(e)=>{setAddress(e.target.value)}}placeholder="Enter Your Address:"/>
//        <h3>Address:{Address}</h3><br />


//     </div>
//   );
// }

// export default App;



// function App(){
//   function handleSubmit(e){
//     e.preventDEfault();
//     alert("form submitted successfully");
//   }
//   return(
//     <form onSubmit={handleSubmit}>
//       <input type="text" placeholder="enter name"/>
//       <button type="submit">Submit</button>
//     </form>
//   )
// }

// export default App;

// import React,{useState,useEffect} from "react";

// function App(){
//   const [count,setCount]=useState(0);

//   useEffect(()=>{
//     document.title="Count:" +count;
//   },[count]);
//   return(
//     <div>
//       <h2>Count:{count}</h2>
//       <button onClick={()=>setCount(count=1)}>
//         Click Me
//       </button>
//     </div>
//   );
// }


// export default App;


// import React,{useState,useEffect} from "react";

// function App(){
//   const [count,setCount]=useState(0);
//   use
// }


// import React, { useState } from "react";

// function App() {
//   const [count, setCount] = useState([0, 0, 0]);

//   const products = ["Laptop", "Mobile", "Headphone"];

//   return (
//     <div>
//       <h1>Shopping Cart</h1>

//       {products.map((item, index) => (
//         <div key={index}>
//           <h3>{item}</h3>

//           <button onClick={() => {
//             let newCount = [...count];
//             newCount[index]++;
//             setCount(newCount);
//           }}>
//             Add to Cart
//           </button>

//           <button onClick={() => {
//             let newCount = [...count];
//             newCount[index] = Math.max(0, newCount[index] - 1);
//             setCount(newCount);
//           }}>
//             -
//           </button>

//           {count[index]}

//           <button onClick={() => {
//             let newCount = [...count];
//             newCount[index]++;
//             setCount(newCount);
//           }}>
//             +
//           </button>
//         </div>
//       ))}

//       <h2>Total Count: {count[0] + count[1] + count[2]}</h2>
//     </div>
//   );
// }

// export default App;



// import React, { useState } from "react";

// function App() {
//   const [qty, setQty] = useState([0, 0, 0]);
//   const [cart, setCart] = useState(0);
//   const products = ["Laptop", "Mobile", "Headphone"];
//   return (
//     <div>
//       <h1>Shopping Cart</h1>
//       {products.map((item, index) => (
//         <div key={index}>
//           <h3>{item}</h3>
//           <p>Quantity: {qty[index]}</p>
//           <button onClick={() =>
//             setQty(qty.map((q, i) =>
//               i === index ? q + 1 : q
//             ))
//           }>+</button>
//           <button onClick={() =>
//             setQty(qty.map((q, i) =>
//               i === index ? Math.max(0, q - 1) : q
//             ))
//           }>-</button>
//           <button onClick={() => {
//             setCart(cart + qty[index]);
//             setQty(qty.map((q, i) =>
//               i === index ? 0 : q
//             ));
//           }}>
//             Add to Cart
//           </button>
//         </div>
//       ))}
//       <h2>Cart Count: {cart}</h2>
//     </div>
//   );
// }

// export default App;


// function App(){
//   const isLoggedIn=false;

//   if(isLoggedIn){
//     return <h2>Welcome User!</h2>;
//   }else{
//     return <h2>Please Login</h2>;
//   };
// }
// export default App;


// function App(){
//   const marks=
// }



// import React, { useState } from "react";

// function App() {
//   const [marks, setMarks] = useState("");
//   const [result, setResult] = useState("");
//   function check() {
//     if (marks >= 90) {
//       return ("Grade A - Pass");
//     }
//     else if (marks >= 75) {
//       return ("Grade B - Pass");
//     }
//     else if (marks >= 50) {
//       return ("Grade C - Pass");
//     }
//     else {
//       return ("Fail");
//     }
//   }
//   return (
//     <div>
//       <h2>Student Marklist</h2>
//       Enter Marks:
//       <input
//         type="number"
//         onChange={(e) => setMarks(e.target.value)}/>
//       <button onClick={check}>Submit</button>
//       <h3>{result}</h3>
//     </div>
//   );
// }

// export default App;




// import React, { useState } from "react";

// function App() {
//   const [amount, setAmount] = useState("");
//   const [discount, setDiscount] = useState(0);
//   function check() {
//     if (amount >= 5000)
//       setDiscount(20);
//     else if (amount >= 3000)
//       setDiscount(10);
//     else if (amount >= 1000)
//       setDiscount(5);
//     else
//       setDiscount(0);
//   }
//   return (
//     <div>
//       <h2>Discount Calculator</h2>

//       Enter Amount:
//       <input
//         type="number"
//         value={amount}
//         onChange={(e) => setAmount(e.target.value)}
//       />
//       <button onClick={check}>Submit</button>

//       <h3>Purchase Amount: {amount}</h3>
//       <h3>Discount: {discount}%</h3>
//     </div>
//   );
// }

// export default App;



// import React, { useState } from "react";

// function App() {
//   const [pass, setPass] = useState("");
//   const [result, setResult] = useState("");

//   function check() {
//     if (
//       pass.length >= 8 &&
//       pass.match(/[A-Z]/) &&
//       pass.match(/[a-z]/) &&
//       pass.match(/[0-9]/) &&
//       pass.match(/[@#$%&]/)
//     )
//       setResult("Strong Password");
//     else
//       setResult("Weak Password");
//   }

//   return (
//     <div>
//       <h2>Password Checker</h2>

//       <input
//         type="password"
//         placeholder="Enter Password"
//         onChange={(e) => setPass(e.target.value)}
//       />

//       <button onClick={check}>Check</button>

//       <h3>{result}</h3>
//     </div>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./components/home";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/Home">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/Login">Login</Link>
      </nav>

      <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;








