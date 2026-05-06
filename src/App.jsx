import Navbar from './components/Navbar'
import ExpenseSummary from './components/ExpenseSummary'
import AddExpense from './components/AddExpense'
import ExpenseList from './components/ExpenseList'

function App() {

  return (
    <>
      <Navbar />
      <ExpenseSummary />
      <AddExpense />
      <ExpenseList />
    </>
  )
}

export default App