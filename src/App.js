import React from "react";
import { Routes,Route } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import "./App.css";

function App(){
  return(
    <div>
      <Routes>
        <Route path="/" element={<Register/>}/>
         <Route path="/login" element={<Login/>}/>
      </Routes>
    </div>
  )
}
export default App;