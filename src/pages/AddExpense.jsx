 import { useState } from "react";
import axios from "axios";

function AddExpense() {

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const handleAdd = async () => {
    await axios.post("http://localhost:8082/expenses/add", {
      amount,
      category,
      description,
      date: new Date().toISOString().split("T")[0],
      userId: user.id
    });

    alert("Expense Added");
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">
        <h3 className="mb-3">Add Expense</h3>

        <input
          className="form-control mb-2"
          placeholder="Amount"
          onChange={(e)=>setAmount(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Category"
          onChange={(e)=>setCategory(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Description"
          onChange={(e)=>setDescription(e.target.value)}
        />

        <button
          className="btn btn-primary w-100 mt-2"
          onClick={handleAdd}
        >
          Add Expense
        </button>

      </div>

    </div>
  );
}

export default AddExpense;