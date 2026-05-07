import { useState } from 'react'

import Navbar from './components/Navbar'
import ExpenseSummary from './components/ExpenseSummary'
import AddExpense from './components/AddExpense'
import ExpenseList from './components/ExpenseList'

function App() {
  const [expenses, setExpenses] = useState([])

  const [editingExpense, setEditingExpense] = useState(null)

  const handleUpdateExpense = function (updatedExpense) {
    setExpenses(prevExpenses =>
      prevExpenses.map(exp => exp.id === updatedExpense.id ? updatedExpense : exp)
    )
    setEditingExpense(null)
  }

  const handleCancelEdit = function () {
    setEditingExpense(null)
  }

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
          <AddExpense
            onAddNewExpense={handleAddNewExpense}
            editingExpense={editingExpense}
            onUpdateExpense={handleUpdateExpense}
            onCancelEdit={handleCancelEdit}
          />
          <ExpenseList
            expenses={expenses}
            onDeleteExpense={handleDeleteExpense}
            onEditExpense={setEditingExpense}
          />
        </div>
      </main>
    </div>
  )
}

export default App