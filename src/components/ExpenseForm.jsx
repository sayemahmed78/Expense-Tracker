import React, { useState } from 'react';
import CATEGORY_COLORS from '../utils/categoryColors';

function ExpenseForm({ onAdd }){
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

  function handleSubmit(e){
    e.preventDefault();
    if(!title || !amount) return;
    onAdd({ title, amount: Number(amount), category });
    setTitle('');
    setAmount('');
    setCategory('Food');
  }

  const selColor = CATEGORY_COLORS[category] || CATEGORY_COLORS.Default;

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} type="number" />
      <select value={category} onChange={e=>setCategory(e.target.value)} style={{ borderColor: selColor }}>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Shopping">Shopping</option>
      </select>
      <button type="submit" style={{ background: selColor }}>Add</button>
    </form>
  );
}

export default ExpenseForm;
