
function AddExpense() {
    return (
        <form>
            <h2>Add New Expense</h2>
            <div>
                <label>Title</label>
                <input type="text" />
            </div>

            <div>
                <label>Amount</label>
                <input type="number" />
            </div>

            <div>
                <label>Category</label>
                <select>
                    <option>Food</option>
                    <option>Transport</option>
                    <option>Travel</option>
                </select>
            </div>

            <div>
                <label>Date</label>
                <input type="date" />
            </div>

            <button type="submit">Add Expense</button>

        </form>
    )
}

export default AddExpense