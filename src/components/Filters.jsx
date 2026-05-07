import { CATEGORIES } from "../constants"
import { Filter, Clock } from 'lucide-react'

function Filters({ selectedCategory, selectedTime, onSelectCategory, onSelectTime }) {

    return (
        <div className="filters">
            <div className="select-wrapper filters-select-wrapper">
                <div className="filter-select-container">
                    <Filter size={16} className="filter-icon" />
                    <select className="filter-select" value={selectedCategory} onChange={(e) => onSelectCategory(e.target.value)}>
                        <option value="All Categories">All Categories</option>
                        {CATEGORIES.map(category => (<option key={category} value={category}>{category}</option>))}
                    </select>
                </div>

                <div className="filter-select-container">
                    <Clock size={16} className="filter-icon" />
                    <select className="filter-select" value={selectedTime} onChange={(e) => onSelectTime(e.target.value)}>
                        <option value="All Time">All Time</option>
                        <option value="This Month">This Month</option>
                        <option value="This Week">This Week</option>
                    </select>
                </div>
            </div>
        </div>
    )
}

export default Filters