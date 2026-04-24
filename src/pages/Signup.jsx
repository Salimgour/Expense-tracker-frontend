import { useState } from "react";
import axios from "axios";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    await axios.post("http://localhost:8082/auth/signup", {
      name,
      email,
      password
    });

    alert("Signup Success");
  };

  return (
    <div className="container mt-5">
      <h2>Signup</h2>

      <input className="form-control mb-2"
        placeholder="Name"
        onChange={(e)=>setName(e.target.value)}
      />

      <input className="form-control mb-2"
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input className="form-control mb-2"
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button className="btn btn-success" onClick={handleSignup}>
        Signup
      </button>
    </div>
  );
}

export default Signup;