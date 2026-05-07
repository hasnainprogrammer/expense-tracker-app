import { Confirm } from "notiflix"
import { useState } from "react";

import { capitalizeFirst, formatAmountInPKR, getMonth, isWithinLast7Days } from "../utils/helpers";
import Filters from "./Filters"
import { Edit, Trash2, Calendar, Tag } from 'lucide-react'

function ExpenseList({ expenses, onDeleteExpense, onEditExpense }) {
  const [selectedCategory, setSelectedCategory] = useState("All Categories")
  const [selectedTime, setSelectedTime] = useState("All Time")


  const handleDelete = function (id) {
    Confirm.show(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      'Yes',
      'No',
      () => onDeleteExpense(id),
      () => console.log('Cancelled'),
      {
        okButtonBackground: '#e74c3c',
        okButtonColor: '#fff',
        cancelButtonBackground: '#bdc3c7',
        titleColor: '#e74c3c',
        messageColor: '#333',
        backgroundColor: '#fff',
        borderRadius: '8px'
      }
    );
  }

  let filteredExpenses = expenses.filter(expense => selectedCategory === "All Categories" ? true : expense.category === selectedCategory);

  if (selectedTime === "This Month") {
    const currentMonth = getMonth();
    filteredExpenses = filteredExpenses.filter(expense =>
      expense.date.startsWith(currentMonth)
    );
  }

  if (selectedTime === "This Week") {
    filteredExpenses = filteredExpenses.filter(expense =>
      isWithinLast7Days(expense.date)
    );
  }

  return (
    <section className="expense-list-section">
      <div className="expense-list-header">
        <h2>Recent Expenses</h2>
        <Filters selectedCategory={selectedCategory} selectedTime={selectedTime} onSelectCategory={setSelectedCategory} onSelectTime={setSelectedTime} />
      </div>
      {filteredExpenses.length > 0 ? (
        <div className="expense-list">
          {filteredExpenses.map(expense => (
            <div className="expense-item" key={expense.id}>
              <div className="expense-info">
                <h3>{capitalizeFirst(expense.title)}</h3>
                <span className="expense-category">
                  <Tag size={14} style={{ marginRight: '4px' }} />
                  {expense.category}
                </span>
              </div>
              <div className="expense-meta-actions">
                <div className="expense-meta">
                  <p className="expense-amount">
                    {formatAmountInPKR(expense.amount)}
                  </p>
                  <p className="expense-date">
                    <Calendar size={14} style={{ marginRight: '4px' }} />
                    {expense.date}
                  </p>
                </div>
                <div className="expense-actions">
                  <button className="btn-edit" onClick={() => onEditExpense(expense)}>
                    <Edit size={16} />
                  </button>
                  <button className="btn-delete" onClick={() => handleDelete(expense.id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : <p className="no-expenses">No expenses added yet</p>}

    </section>
  )
}

export default ExpenseList