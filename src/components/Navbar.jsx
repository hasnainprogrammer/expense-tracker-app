import { Wallet, Sun, Moon } from 'lucide-react'

function Navbar({ onToggleDarkMode, isDarkMode }) {
  return (
    <header className="navbar">
      <div className="logo-container">
        <Wallet className="logo-icon" size={28} />
        <h2 className="logo">ExpenseTracker</h2>
      </div>
      <button className="theme-toggle" onClick={onToggleDarkMode}>
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  )
}

export default Navbar