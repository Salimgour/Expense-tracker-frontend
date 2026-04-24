 import { useState } from "react";
import axios from "axios";

function Login() {

  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {

    if (isLogin) {
      const res = await axios.post("http://localhost:8082/auth/login", {
        email,
        password
      });

      if (res.data) {
        localStorage.setItem("user", JSON.stringify(res.data));
        alert("Login Success");
        window.location.href = "/dashboard";
      } else {
        alert("Invalid credentials");
      }

    } else {
      await axios.post("http://localhost:8082/auth/signup", {
        name,
        email,
        password
      });

      alert("Signup Success");
      setIsLogin(true);
    }
  };

  return (
    <div className="container-fluid vh-100">

      <div className="row h-100">

        {/* LEFT SIDE */}
        <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center"
             style={{background:"#2c2f48", color:"white"}}>
          
          <div>
            <h2>Expense Tracker</h2>
            <p>Manage your expenses smartly 💰</p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="col-md-6 d-flex align-items-center justify-content-center">

          <div className="card p-4 shadow" style={{width:"350px"}}>

            <h3 className="text-center mb-3">
              {isLogin ? "Login" : "Signup"}
            </h3>

            {!isLogin && (
              <input
                className="form-control mb-2"
                placeholder="Name"
                onChange={(e)=>setName(e.target.value)}
              />
            )}

            <input
              className="form-control mb-2"
              placeholder="Email"
              onChange={(e)=>setEmail(e.target.value)}
            />

            <input
              className="form-control mb-2"
              type="password"
              placeholder="Password"
              onChange={(e)=>setPassword(e.target.value)}
            />

            <button className="btn btn-success w-100" onClick={handleSubmit}>
              {isLogin ? "Login" : "Signup"}
            </button>

            <p className="text-center mt-3" style={{cursor:"pointer"}}
               onClick={()=>setIsLogin(!isLogin)}>
              {isLogin ? "New user? Signup" : "Already have account?"}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;