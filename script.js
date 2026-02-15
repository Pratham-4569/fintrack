let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {
    const list = document.getElementById("list");
    const incomeEl = document.getElementById("income");
    const expenseEl = document.getElementById("expense");
    const balanceEl = document.getElementById("balance");

    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach((t, index) => {
        if (t.type === "income") {
            income += t.amount;
        } else {
            expense += t.amount;
        }

        const li = document.createElement("li");
        li.innerHTML = `
            ${t.desc} - ₹${t.amount}
            <span class="delete" onclick="deleteTransaction(${index})">X</span>
        `;
        list.appendChild(li);
    });

    incomeEl.textContent = "₹" + income;
    expenseEl.textContent = "₹" + expense;
    balanceEl.textContent = "₹" + (income - expense);

    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction() {
    const desc = document.getElementById("desc").value;
    const amount = parseFloat(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (!desc || isNaN(amount)) {
        alert("Enter valid details");
        return;
    }

    transactions.push({ desc, amount, type });

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";

    updateUI();
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    updateUI();
}

updateUI();
