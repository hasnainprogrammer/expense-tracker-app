export const capitalizeFirst = (str) => str[0].toUpperCase() + str.slice(1)

export const getLocalISOString = (date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export const getToday = () => getLocalISOString(new Date());
export const getMonth = () => getLocalISOString(new Date()).slice(0, 7);

export const isWithinLast7Days = (dateStr) => {
    const expenseDate = new Date(dateStr);
    const today = new Date();
    // Neutralize time to strictly compare calendar dates
    expenseDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    const diffTime = Math.abs(today - expenseDate);
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    return diffDays <= 7 && expenseDate <= today;
}

export const formatAmountInPKR = (amount) => (new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 0
}).format(amount)
)

export const getHighestSpendingCategory = function (expenses) {
    const totals = expenses.reduce(function (acc, expense) {
        const category = expense.category;
        const amount = Number(expense.amount);

        acc[category] = (acc[category] || 0) + amount;
        return acc;
    }, {});

    let maxCategory = null;
    let maxAmount = 0;

    for (const category in totals) {
        if (totals[category] > maxAmount) {
            maxAmount = totals[category];
            maxCategory = category;
        }
    }

    return {
        category: maxCategory,
        total: maxAmount
    };
}