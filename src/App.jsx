import React, { useEffect, useState } from "react";
import './App.css';
import Header from './components/Header';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseChart from './components/ExpenseChart';
import ExpenseBarChart from './components/ExpenseBarChart';
import MonthlyChart from './components/MonthlyChart';
import CATEGORY_COLORS from './utils/categoryColors';

const initialExpenses = [
  { id: 1, title: 'Burger', amount: 350, category: 'Food' },
  { id: 2, title: 'Bus', amount: 100, category: 'Transport' },
  { id: 3, title: 'Pizza', amount: 500, category: 'Food' },
  { id: 4, title: 'Shirt', amount: 1200, category: 'Shopping' },
];

function App() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem('expenses');
      return saved ? JSON.parse(saved) : initialExpenses;
    } catch (e) {
      return initialExpenses;
    }
  });

  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  function addExpense(expense) {
    setExpenses(prev => [{ id: Date.now(), ...expense }, ...prev]);
  }

  const filteredExpenses = selectedCategory === 'All'
    ? expenses
    : expenses.filter(e => e.category === selectedCategory);

  const chartData = expenses.reduce((acc, item) => {
    const exist = acc.find(d => d.category === item.category);
    if (exist) exist.amount += Number(item.amount);
    else acc.push({ category: item.category, amount: Number(item.amount) });
    return acc;
  }, []);

  return (
    <div className="app">
      <Header />
      <main className="container">
        <section className="controls">
          <ExpenseForm onAdd={addExpense} />
          <div className="filter">
            <label>Category</label>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              style={{ borderColor: selectedCategory === 'All' ? 'var(--border)' : (CATEGORY_COLORS[selectedCategory] || CATEGORY_COLORS.Default) }}
            >
              <option value="All">All</option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
            </select>
          </div>
        </section>

        <section className="content">
          <div className="charts">
            <div className="card">
              <h2>Expense Pie Chart</h2>
              <ExpenseChart data={chartData} />
            </div>
            <div className="card">
              <h2>Expense Bar Chart</h2>
              <ExpenseBarChart data={chartData} />
            </div>
            <div className="card">
              <h2>Monthly/Line Chart</h2>
              <MonthlyChart />
            </div>
          </div>

          <div className="card list">
            <h2>Expenses</h2>
            <ExpenseList items={filteredExpenses} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
