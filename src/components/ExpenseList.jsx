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
    "title": "tour to kalaam",
    "amount": 200,
    "category": "Travel",
    "date": "2026-05-06"
  },
]

function ExpenseList() {
  return <>
    <Filters />
    {expenses.map(expense => (
      <div key={expense.id}>
        <p>{expense.title}</p>
        <p>{expense.amount}</p>
        <span>{expense.category}</span>
        <p>{expense.date}</p>
      </div>
    ))}
  </>
}

export default ExpenseList