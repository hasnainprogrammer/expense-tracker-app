import Card from './Card'

function ExpenseSummary() {
  return (
    <>
      <Card label="Total Spending" value="3000" />
      <Card label="Number of Transactions" value="100" />
      <Card label="Number of TransactionsTop Spending Category" value="Food (2000)" />
    </>
  )
}

export default ExpenseSummary