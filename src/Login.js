import React, { useState } from "react";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    axios.post("https://worksheet-auth.mashupstack.com/login", {
      email: email,
      password: password
    })

    .then(function(response) {

      console.log("Token:", response.data.token);
      alert("Successfully Logged In");

    })

    .catch(function(error) {

      alert("Login Failed: " + error.response.data.message);

    });

  }

  return (
    <div className="container mt-5">

      <h2 className="text-center">Login</h2>

      <form onSubmit={handleLogin} className="card p-4">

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

        <button className="btn btn-success">
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;