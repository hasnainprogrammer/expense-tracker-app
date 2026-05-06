function Filters() {
    return (
        <div className="filters">
            <div className="select-wrapper filters-select-wrapper">
                <select className="filter-select">
                    <option value="all">All Time</option>
                    <option value="month">This Month</option>
                    <option value="week">This Week</option>
                </select>
            </div>
        </div>
    )
}

export default Filters