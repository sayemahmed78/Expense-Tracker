import React from 'react';
import ExpenseItem from './ExpenseItem';

function ExpenseList({ items }){
  if(!items || items.length === 0) return <p className="empty">No expenses yet.</p>;

  return (
    <ul className="expense-list">
      {items.map(item => (
        <ExpenseItem key={item.id} item={item} />
      ))}
    </ul>
  );
}

export default ExpenseList;
