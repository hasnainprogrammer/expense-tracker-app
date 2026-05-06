function Card({ label, value }) {
  return (
    <div className="card">
      <h4 className="card-label">{label}</h4>
      <h1 className="card-value">{value}</h1>
    </div>
  )
}

export default Card