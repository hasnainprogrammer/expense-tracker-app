import { useState } from 'react'

import Navbar from './components/Navbar'
import ExpenseSummary from './components/ExpenseSummary'
import AddExpense from './components/AddExpense'
import ExpenseList from './components/ExpenseList'

function App() {
  const [expenses, setExpenses] = useState([])

  const handleAddNewExpense = function (newExpense) {
    setExpenses(prevExpenses => [...prevExpenses, newExpense])
  }

  const handleDeleteExpense = function (id) {
    setExpenses(prevExpenses => prevExpenses.filter(expense => expense.id !== id))
  }

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <div className="top-section">
          <ExpenseSummary expenses={expenses} />
        </div>
        <div className="bottom-section">
          <AddExpense onAddNewExpense={handleAddNewExpense} />
          <ExpenseList expenses={expenses} onDeleteExpense={handleDeleteExpense} />
        </div>
      </main>
    </div>
  )
}

export default App