import React, { useEffect, useMemo, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Pencil, Trash2, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./BudgetTracker.css";

const CATEGORY_OPTIONS = [
  "Venue",
  "Catering",
  "Decoration",
  "Photography",
  "Makeup",
  "Fashion Designing",
  "Tourist Places",
  "Other",
];

const COLORS = [
  "#c9a227",
  "#33b261",
  "#b74545",
  "#316bca",
  "#d87e3d",
  "#944ad8",
  "#26b3a2",
  "#ce9d0a",
  "#6e7480",
];

function BudgetTracker() {
  const navigate = useNavigate();

  const [totalBudget, setTotalBudget] = useState(1000000);
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [budgetInput, setBudgetInput] = useState("1000000");

  const [selectedCategory, setSelectedCategory] = useState("Venue");
  const [amountInput, setAmountInput] = useState("");
  const [noteInput, setNoteInput] = useState("");

  const [expenses, setExpenses] = useState([
    { id: 1, category: "Venue", amount: 250000, note: "Taj Palace" },
    { id: 2, category: "Catering", amount: 150000, note: "Grand Kitchen" },
    { id: 3, category: "Decoration", amount: 80000, note: "Royal Floral Studio" },
    { id: 4, category: "Photography", amount: 50000, note: "Premium Shoot Team" },
  ]);

  useEffect(() => {
    const savedBudget = localStorage.getItem("eventTotalBudget");
    const savedExpenses = localStorage.getItem("eventExpenses");

    if (savedBudget) {
      setTotalBudget(Number(savedBudget));
      setBudgetInput(savedBudget);
    }

    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("eventTotalBudget", totalBudget.toString());
  }, [totalBudget]);

  useEffect(() => {
    localStorage.setItem("eventExpenses", JSON.stringify(expenses));
  }, [expenses]);

  const totalSpent = useMemo(() => {
    return expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  }, [expenses]);

  const remainingBudget = totalBudget - totalSpent;

  const usedPercentage = totalBudget > 0 ? Math.min((totalSpent / totalBudget) * 100, 100) : 0;

  const chartData = useMemo(() => {
    const grouped = {};

    expenses.forEach((item) => {
      if (!grouped[item.category]) {
        grouped[item.category] = 0;
      }
      grouped[item.category] += Number(item.amount);
    });

    return Object.keys(grouped).map((key) => ({
      name: key,
      value: grouped[key],
    }));
  }, [expenses]);

  const handleBudgetSave = () => {
    const newBudget = Number(budgetInput);

    if (!newBudget || newBudget <= 0) {
      alert("Please enter a valid total budget.");
      return;
    }

    setTotalBudget(newBudget);
    setIsEditingBudget(false);
  };

  const handleAddExpense = () => {
    const amount = Number(amountInput);

    if (!selectedCategory) {
      alert("Please select a category.");
      return;
    }

    if (!amount || amount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    const newExpense = {
      id: Date.now(),
      category: selectedCategory,
      amount,
      note: noteInput.trim() || "No note",
    };

    setExpenses((prev) => [...prev, newExpense]);
    setAmountInput("");
    setNoteInput("");
    setSelectedCategory("Venue");
  };

  const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const handleEditExpense = (id) => {
    const expenseToEdit = expenses.find((item) => item.id === id);

    if (!expenseToEdit) return;

    const newAmount = prompt("Enter new amount", expenseToEdit.amount);
    const newNote = prompt("Enter new note", expenseToEdit.note);

    if (newAmount === null || newNote === null) return;

    const parsedAmount = Number(newAmount);

    if (!parsedAmount || parsedAmount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    setExpenses((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              amount: parsedAmount,
              note: newNote.trim() || "No note",
            }
          : item
      )
    );
  };

  return (
    <div className="budget-page">
      <div className="budget-header">
        <button className="back-btn" onClick={() => navigate("/user/home")}>
          <ArrowLeft size={18} />
          Back
        </button>

        <h1>BUDGET TRACKER</h1>
      </div>

      <div className="budget-grid">
        {/* LEFT SIDE */}
        <div className="budget-left-column">
          <div className="budget-summary-card">
            <div className="card-top-row">
              <span>Total Budget</span>
              <button
                className="edit-budget-btn"
                onClick={() => setIsEditingBudget(!isEditingBudget)}
              >
                <Pencil size={16} />
              </button>
            </div>

            {isEditingBudget ? (
              <div className="budget-edit-box">
                <input
                  type="number"
                  value={budgetInput}
                  onChange={(e) => setBudgetInput(e.target.value)}
                  placeholder="Enter total budget"
                />
                <button onClick={handleBudgetSave}>Save</button>
              </div>
            ) : (
              <h2 className="gold-text">₹{totalBudget.toLocaleString("en-IN")}</h2>
            )}
          </div>

          <div className="budget-summary-card">
            <span>Total Spent</span>
            <h2 className="red-text">₹{totalSpent.toLocaleString("en-IN")}</h2>
          </div>

          <div className="budget-summary-card">
            <span>Remaining</span>
            <h2 className={remainingBudget >= 0 ? "green-text" : "red-text"}>
              ₹{remainingBudget.toLocaleString("en-IN")}
            </h2>
          </div>

          <div className="budget-summary-card">
            <div className="progress-top">
              <span>Budget Used</span>
              <span>{usedPercentage.toFixed(0)}%</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${usedPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* CENTER */}
        <div className="budget-chart-card">
          <h2>SPENDING BREAKDOWN</h2>

          {chartData.length > 0 ? (
            <>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      dataKey="value"
                      stroke = "none"
                      paddingAngle = {0}
                    >
                      {chartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-legend">
                {chartData.map((item, index) => (
                  <div className="legend-item" key={item.name}>
                    <span
                      className="legend-dot"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    ></span>
                    <span>
                      {item.name}: ₹{item.value.toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="empty-text">No expenses added yet.</p>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="budget-right-column">
          <div className="budget-form-card">
            <h2>ADD EXPENSE</h2>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {CATEGORY_OPTIONS.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Amount (₹)"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
            />

            <input
              type="text"
              placeholder="Note (optional)"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
            />

            <button className="add-expense-btn" onClick={handleAddExpense}>
              + ADD
            </button>
          </div>

          <div className="budget-expenses-card">
            <h2>EXPENSES</h2>

            {expenses.length === 0 ? (
              <p className="empty-text">No expenses found.</p>
            ) : (
              <div className="expense-list">
                {expenses.map((item) => (
                  <div className="expense-item" key={item.id}>
                    <div className="expense-left">
                      <h3>{item.category}</h3>
                      <p>{item.note}</p>
                    </div>

                    <div className="expense-right">
                      <span>₹{Number(item.amount).toLocaleString("en-IN")}</span>

                      <div className="expense-actions">
                        <button onClick={() => handleEditExpense(item.id)}>
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => handleDeleteExpense(item.id)}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BudgetTracker;