function AddExpense() {
    return (
        <section className="add-expense-section">
            <form className="add-expense-form">
                <h2>Add New Expense</h2>
                <div className="form-group">
                    <label>Title</label>
                    <input type="text" placeholder="e.g. Lunch" />
                </div>

                <div className="form-group">
                    <label>Amount</label>
                    <input type="number" placeholder="e.g. 15.00" />
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <div className="select-wrapper">
                        <select>
                            <option>Food</option>
                            <option>Transport</option>
                            <option>Travel</option>
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label>Date</label>
                    <input type="date" />
                </div>

                <button type="submit" className="btn-primary">Add Expense</button>
            </form>
        </section>
    )
}

export default AddExpense