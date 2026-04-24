 import { useNavigate, useLocation } from "react-router-dom";
import { FaChartPie, FaPlusCircle, FaSignOutAlt, FaWallet } from "react-icons/fa";

function Sidebar({ isOpen, toggle }) {

  const navigate = useNavigate();
  const location = useLocation(); // 🔥 active route detect

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // 🔥 active style function
  const getStyle = (path) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "10px",
    background: location.pathname === path ? "#334155" : "transparent",
    color: location.pathname === path ? "#38bdf8" : "white"
  });

  return (
    <>
      {/* MOBILE SIDEBAR */}
      <div
        style={{
          width: "220px",
          height: "100vh",
          background: "#1e293b",
          color: "white",
          position: "fixed",
          top: 0,
          left: isOpen ? "0" : "-220px",
          transition: "0.3s",
          padding: "20px",
          zIndex: 1000
        }}
        className="d-md-none"
      >

        <h4 className="mb-4 d-flex align-items-center gap-2">
          <FaWallet /> Expense
        </h4>

        <div style={getStyle("/dashboard")}
             onClick={()=>{navigate("/dashboard"); toggle();}}>
          <FaChartPie /> Dashboard
        </div>

        <div style={getStyle("/add")}
             onClick={()=>{navigate("/add"); toggle();}}>
          <FaPlusCircle /> Add Expense
        </div>

        <div className="mt-5 text-danger d-flex align-items-center gap-2"
             style={{cursor:"pointer"}}
             onClick={logout}>
          <FaSignOutAlt /> Logout
        </div>

      </div>

      {/* DESKTOP SIDEBAR */}
      <div
        style={{
          width: "220px",
          height: "100vh",
          background: "#1e293b",
          color: "white",
          position: "fixed",
          top: 0,
          left: 0,
          padding: "20px"
        }}
        className="d-none d-md-block"
      >

        <h4 className="mb-4 d-flex align-items-center gap-2">
          <FaWallet /> Expense
        </h4>

        <div style={getStyle("/dashboard")}
             onClick={()=>navigate("/dashboard")}>
          <FaChartPie /> Dashboard
        </div>

        <div style={getStyle("/add")}
             onClick={()=>navigate("/add")}>
          <FaPlusCircle /> Add Expense
        </div>

        <div className="mt-5 text-danger d-flex align-items-center gap-2"
             style={{cursor:"pointer"}}
             onClick={logout}>
          <FaSignOutAlt /> Logout
        </div>

      </div>
    </>
  );
}

export default Sidebar;