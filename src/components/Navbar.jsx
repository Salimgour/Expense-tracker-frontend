 import { useState, useEffect } from "react";
import { FaMoon, FaSun, FaUserCircle } from "react-icons/fa";

function Navbar({ toggleSidebar }) {

  // ✅ INITIAL STATE localStorage से
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ सिर्फ DOM sync (NO setState here)
  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [dark]);

  // ✅ toggle
  const toggleTheme = () => {
    const newTheme = !dark;
    setDark(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  return (
    <div
      style={{
        height: "60px",
        background: dark ? "#1e293b" : "#ffffff",
        color: dark ? "white" : "black",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 500
      }}
    >

      {/* LEFT */}
      <div className="d-flex align-items-center">
        <button 
          className="btn btn-dark me-3 d-md-none"
          onClick={toggleSidebar}
        >
          ☰
        </button>

        <h5 className="m-0">Dashboard</h5>
      </div>

      {/* RIGHT */}
      <div className="d-flex align-items-center gap-3">

        {/* DARK MODE */}
        <div style={{ cursor: "pointer" }} onClick={toggleTheme}>
          {dark ? <FaSun size={20}/> : <FaMoon size={20}/>}
        </div>

        {/* PROFILE */}
        <div className="d-flex align-items-center gap-2">
          <FaUserCircle size={22}/>
          <span>{user?.name}</span>
        </div>

      </div>

    </div>
  );
}

export default Navbar;