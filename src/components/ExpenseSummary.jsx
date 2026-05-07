import { formatAmountInPKR, getHighestSpendingCategory } from '../utils/helpers';
import Card from './Card'

function ExpenseSummary({ expenses }) {
  const totalSpending = expenses.reduce((acc, expense) => acc + Number(expense.amount), 0);
  const numberOfTransactions = expenses.length;
  const topSpendingCategory = getHighestSpendingCategory(expenses)

  return (
    <section className="expense-summary">
      <Card 
        label="Total Spending" 
        value={formatAmountInPKR(totalSpending)} 
        icon="DollarSign"
      />
      <Card 
        label="Number of Transactions" 
        value={numberOfTransactions} 
        icon="Receipt"
      />
      <Card 
        label="Top Spending Category" 
        value={expenses.length > 0 ? `${topSpendingCategory.category} (Rs ${topSpendingCategory.total})` : "N/A"}
        icon="TrendingUp"
      />
    </section>
  )
}

export default ExpenseSummary