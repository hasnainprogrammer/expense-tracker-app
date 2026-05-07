import { DollarSign, Receipt, TrendingUp } from 'lucide-react'

function Card({ label, value, icon }) {
  const getIcon = () => {
    switch(icon) {
      case 'DollarSign':
        return <DollarSign className="card-icon" size={24} />
      case 'Receipt':
        return <Receipt className="card-icon" size={24} />
      case 'TrendingUp':
        return <TrendingUp className="card-icon" size={24} />
      default:
        return null
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        {getIcon()}
        <h4 className="card-label">{label}</h4>
      </div>
      <h1 className="card-value">{value}</h1>
    </div>
  )
}

export default Card