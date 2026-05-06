import Navbar from './components/Navbar'
import ExpenseSummary from './components/ExpenseSummary'
import AddExpense from './components/AddExpense'
import ExpenseList from './components/ExpenseList'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <div className="top-section">
          <ExpenseSummary />
        </div>
        <div className="bottom-section">
          <AddExpense />
          <ExpenseList />
        </div>
      </main>
    </div>
  )
}

export default App