import Card from './Card'

function ExpenseSummary() {
  return (
    <section className="expense-summary">
      <Card label="Total Spending" value="$3,000" />
      <Card label="Transactions" value="100" />
      <Card label="Top Category" value="Food ($2k)" />
    </section>
  )
}

export default ExpenseSummary