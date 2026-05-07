function Navbar({ onToggleDarkMode, isDarkMode }) {
  return (
    <header className="navbar">
      <h2 className="logo">ExpenseTracker</h2>
      <button className="theme-toggle" onClick={onToggleDarkMode}>{isDarkMode ? "Light Mode" : "Dark Mode"}</button>
    </header>
  )
}

export default Navbar