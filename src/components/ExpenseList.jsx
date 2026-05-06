import Filters from "./Filters"

const expenses = [
  {
    "id": "1",
    "title": "Lunch",
    "amount": 500,
    "category": "Food",
    "date": "2026-05-06"
  },
  {
    "id": "2",
    "title": "Visited friend's home",
    "amount": 300,
    "category": "Transport",
    "date": "2026-05-06"
  },
  {
    "id": "3",
    "title": "Tour to Kalaam",
    "amount": 200,
    "category": "Travel",
    "date": "2026-05-06"
  },
]

function ExpenseList() {
  return (
    <section className="expense-list-section">
      <div className="expense-list-header">
        <h2>Recent Expenses</h2>
        <Filters />
      </div>
      <div className="expense-list">
        {expenses.map(expense => (
          <div className="expense-item" key={expense.id}>
            <div className="expense-info">
              <h3>{expense.title}</h3>
              <span className="expense-category">{expense.category}</span>
            </div>
            <div className="expense-meta">
              <p className="expense-amount">${expense.amount}</p>
              <p className="expense-date">{expense.date}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ExpenseList