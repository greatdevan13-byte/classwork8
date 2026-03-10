import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    axios.post("https://worksheet-auth.mashupstack.com/register", {
      user_name: name,
      email: email,
      password: password
    })

    .then(function(response) {
      alert("Registration Successful");
      navigate("/login");
    })

    .catch(function(error) {
      alert("Error: " + error.response.data.message);
    });

  }

  return (
    <div className="container mt-5">
      <h2 className="text-center">Register</h2>

      <form onSubmit={handleSubmit} className="card p-4">

        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            className="form-control"
            onChange={(e)=>setName(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            onChange={(e)=>setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            onChange={(e)=>setPassword(e.target.value)}
          />
        </div>

        <button className="btn btn-primary">
          Register
        </button>

      </form>
    </div>
  );
}

export default Register;