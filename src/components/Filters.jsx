import { CATEGORIES } from "../constants"

function Filters({ selectedCategory, selectedTime, onSelectCategory, onSelectTime }) {

    return (
        <div className="filters">
            <div className="select-wrapper filters-select-wrapper">
                <select className="filter-select" value={selectedCategory} onChange={(e) => onSelectCategory(e.target.value)}>
                    <option value="All Categories">All Categories</option>
                    {CATEGORIES.map(category => (<option key={category} value={category}>{category}</option>))}
                </select>

                <select className="filter-select" value={selectedTime} onChange={(e) => onSelectTime(e.target.value)}>
                    <option value="All Time">All Time</option>
                    <option value="This Month">This Month</option>
                    <option value="This Week">This Week</option>
                </select>
            </div>
        </div>
    )
}

export default Filters