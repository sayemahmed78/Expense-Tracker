import React from 'react';
import CATEGORY_COLORS from '../utils/categoryColors';

function ExpenseItem({ item }){
  const color = CATEGORY_COLORS[item.category] || CATEGORY_COLORS.Default;
  return (
    <li className="expense-item" style={{ borderLeft: `6px solid ${color}` }}>
      <div>
        <div className="title">{item.title}</div>
        <div className="cat">{item.category}</div>
      </div>
      <div className="amount">${item.amount}</div>
    </li>
  );
}

export default ExpenseItem;
