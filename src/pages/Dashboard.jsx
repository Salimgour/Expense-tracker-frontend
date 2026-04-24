 import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

function Dashboard() {

  const [expenses, setExpenses] = useState([]);
  const [open, setOpen] = useState(false);

  // MODAL
  const [showModal, setShowModal] = useState(false);
  const [editExpense, setEditExpense] = useState(null);

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  // FETCH DATA
  useEffect(() => {
    if (!user) return;

    axios.get(`http://localhost:8082/expenses/user/${user.id}`)
      .then(res => {
        console.log("DATA:", res.data); // debug
        setExpenses(res.data);
      })
      .catch(err => console.log(err));
  }, []);

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this expense?")) return;

    await axios.delete(`http://localhost:8082/expenses/delete/${id}`);
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  // OPEN EDIT
  const handleEdit = (e) => {
    setEditExpense(e);
    setAmount(e.amount);
    setCategory(e.category);
    setDescription(e.description);
    setDate(e.date);
    setShowModal(true);
  };

  // UPDATE
  const handleUpdate = async () => {
    await axios.put(`http://localhost:8082/expenses/update/${editExpense.id}`, {
      amount,
      category,
      description,
      date,
      userId: editExpense.userId
    });

    setExpenses(prev =>
      prev.map(e =>
        e.id === editExpense.id
          ? { ...e, amount, category, description, date }
          : e
      )
    );

    setShowModal(false);
  };

  // 📊 CATEGORY DATA (FIXED)
  const categoryData = {};
  expenses.forEach(e => {
    const cat = e.category?.toLowerCase() || "other";
    const amt = Number(e.amount) || 0;
    categoryData[cat] = (categoryData[cat] || 0) + amt;
  });

  const pieData = {
    labels: Object.keys(categoryData).length ? Object.keys(categoryData) : ["No Data"],
    datasets: [{
      data: Object.values(categoryData).length ? Object.values(categoryData) : [1],
      backgroundColor: ["#6366f1", "#22c55e", "#f59e0b", "#ef4444"]
    }]
  };

  // 📊 DATE DATA (FIXED)
  const dateData = {};
  expenses.forEach(e => {
    const d = e.date || "unknown";
    const amt = Number(e.amount) || 0;
    dateData[d] = (dateData[d] || 0) + amt;
  });

  const barData = {
    labels: Object.keys(dateData).length ? Object.keys(dateData) : ["No Data"],
    datasets: [{
      label: "Daily Expense",
      data: Object.values(dateData).length ? Object.values(dateData) : [0],
      backgroundColor: "#6366f1"
    }]
  };

  // 💳 CREDIT CARD
  const totalLimit = 10000;
  const totalExpense = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const remaining = totalLimit - totalExpense;
  const percentUsed = ((totalExpense / totalLimit) * 100).toFixed(1);

  return (
    <div style={{ display: "flex" }}>

      <Sidebar isOpen={open} toggle={() => setOpen(false)} />

      <div style={{ marginLeft: "220px", flex: 1 }}>

        <Navbar toggleSidebar={() => setOpen(!open)} />

        <div style={{
          padding: "20px",
          background: "#f4f6f9",
          minHeight: "100vh"
        }}>

          <h4 className="mb-4">Welcome, {user?.name}</h4>

          {/* CHARTS */}
          <div className="row mb-4 align-items-stretch">

            {/* PIE */}
            <div className="col-md-6 mb-3">
              <div className="card p-3 shadow h-100" style={{ borderRadius: "15px" }}>
                <h5 className="text-center">Category Wise Expense</h5>
                <div style={{ height: "300px" }}>
                  <Pie data={pieData} options={{ maintainAspectRatio: false }} />
                </div>
              </div>
            </div>

            {/* BAR + CREDIT */}
            <div className="col-md-6 mb-3 d-flex flex-column gap-3">

              <div className="card p-3 shadow" style={{ borderRadius: "15px" }}>
                <h5 className="text-center">Daily Expense</h5>
                <div style={{ height: "300px" }}>
                  <Bar data={barData} options={{ maintainAspectRatio: false }} />
                </div>
              </div>

              <div className="card p-3" style={{
                borderRadius: "15px",
                background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                color: "white"
              }}>
                <h5>💳 Credit Card</h5>
                <h3>₹ {remaining}</h3>
                <p>Remaining Balance</p>

                <div style={{
                  height: "10px",
                  background: "#ffffff33",
                  borderRadius: "10px",
                  overflow: "hidden"
                }}>
                  <div style={{
                    width: `${percentUsed}%`,
                    background: "#ef4444",
                    height: "100%"
                  }}></div>
                </div>

                <div className="d-flex justify-content-between mt-2">
                  <small>Used: ₹ {totalExpense}</small>
                  <small>Limit: ₹ {totalLimit}</small>
                </div>
              </div>

            </div>
          </div>

          {/* TABLE */}
          <div className="card p-3 shadow">
            <h5>Your Expenses</h5>

            <table className="table table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Amount</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {expenses.map((e) => (
                  <tr key={e.id}>
                    <td>₹ {e.amount}</td>
                    <td>{e.category}</td>
                    <td>{e.description}</td>
                    <td>{e.date}</td>

                    <td>
                      <button className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(e)}>
                        Edit
                      </button>

                      <button className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(e.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MODAL */}
          {showModal && (
            <>
              <div className="modal fade show d-block">
                <div className="modal-dialog">
                  <div className="modal-content">

                    <div className="modal-header">
                      <h5>Edit Expense</h5>
                      <button className="btn-close" onClick={() => setShowModal(false)}></button>
                    </div>

                    <div className="modal-body">
                      <input className="form-control mb-2"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />

                      <input className="form-control mb-2"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                      />

                      <input className="form-control mb-2"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />

                      <input type="date"
                        className="form-control"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </div>

                    <div className="modal-footer">
                      <button className="btn btn-secondary"
                        onClick={() => setShowModal(false)}>
                        Cancel
                      </button>

                      <button className="btn btn-success"
                        onClick={handleUpdate}>
                        Update
                      </button>
                    </div>

                  </div>
                </div>
              </div>

              <div className="modal-backdrop fade show"></div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default Dashboard;