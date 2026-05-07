import { Notify } from "notiflix";
import { useState, useEffect } from "react"
import { v4 as uuidv4 } from "uuid";
import { CATEGORIES } from "../constants";
import { Tag, DollarSign, Calendar, ShoppingCart, Plus, X } from 'lucide-react';

function AddExpense({ onAddNewExpense, editingExpense, onUpdateExpense, onCancelEdit }) {
    const [expense, setExpense] = useState({
        id: "",
        title: "",
        amount: 0,
        category: "",
        date: ""
    })

    const { title, amount, category, date } = expense;

    useEffect(() => {
        if (editingExpense) {
            setExpense(editingExpense);
        } else {
            setExpense({ id: "", title: "", amount: 0, category: "", date: "" });
        }
    }, [editingExpense]);

    const handleChange = function (e) {
        const { id, value } = e.target
        setExpense(prevExpense => ({
            ...prevExpense,
            [id]: value,
        }))
    }

    const handleSubmit = function (e) {
        e.preventDefault()

        if (!title || !amount || !category || !date) {
            Notify.failure('Please fill all the fields', {
                width: '280px',
                position: 'right-top',
                distance: '20px',
                borderRadius: '8px',
                timeout: 3000,
                background: '#e74c3c',
                textColor: '#fff',
                fontSize: '14px',
                showOnlyTheLastOne: true,
            });
            return
        }

        if (editingExpense) {
            onUpdateExpense(expense)
        } else {
            onAddNewExpense({
                ...expense,
                id: uuidv4()
            })
        }
        setExpense({
            id: "",
            title: "",
            amount: 0,
            category: "",
            date: ""
        })
    }

    return (
        <section className="add-expense-section">
            <form className="add-expense-form" onSubmit={handleSubmit}>
                <h2>{editingExpense ? "Edit Expense" : "Add New Expense"}</h2>
                <div className="form-group">
                    <label><Tag size={16} style={{ marginRight: '8px' }} />Title</label>
                    <input type="text" id="title" placeholder="e.g. Lunch" value={title} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label><DollarSign size={16} style={{ marginRight: '8px' }} />Amount</label>
                    <input type="number" id="amount" placeholder="e.g. 15.00" value={amount} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label><ShoppingCart size={16} style={{ marginRight: '8px' }} />Category</label>
                    <div className="select-wrapper">
                        <select id="category" value={category} onChange={handleChange}>
                            <option value="">Select Category</option>
                            {CATEGORIES.map(category => (<option key={category} value={category}>{category}</option>))}
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label><Calendar size={16} style={{ marginRight: '8px' }} />Date</label>
                    <input type="date" id="date" value={date} onChange={handleChange} />
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                        {editingExpense ? (
                            <><Plus size={16} style={{ marginRight: '8px' }} />Update</>
                        ) : (
                            <><Plus size={16} style={{ marginRight: '8px' }} />Add Expense</>
                        )}
                    </button>
                    {editingExpense && (
                        <button type="button" className="btn-delete" style={{ flex: 1 }} onClick={onCancelEdit}>
                            <X size={16} style={{ marginRight: '8px' }} />Cancel
                        </button>
                    )}
                </div>
            </form>
        </section>
    )
}

export default AddExpense