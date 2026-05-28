const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("expense-form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

let transactions = [];

function updateValues() {
  const amounts = transactions.map(item => item.amount);

  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

  const incomeAmount = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  const expenseAmount = (
    amounts
      .filter(item => item < 0)
      .reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);

  balance.innerText = `₹${total}`;
  income.innerText = `₹${incomeAmount}`;
  expense.innerText = `₹${expenseAmount}`;
}

function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? "-" : "+";

  const item = document.createElement("li");

  item.classList.add(transaction.amount < 0 ? "minus" : "plus");

  item.innerHTML = `
    ${transaction.text}
    <span>${sign}₹${Math.abs(transaction.amount)}</span>
  `;

  list.appendChild(item);
}

function addTransaction(e) {
  e.preventDefault();

  if (text.value.trim() === "" || amount.value.trim() === "") {
    alert("Please enter description and amount");
  } else {
    const transaction = {
      id: Date.now(),
      text: text.value,
      amount: +amount.value
    };

    transactions.push(transaction);

    addTransactionDOM(transaction);
    updateValues();

    text.value = "";
    amount.value = "";
  }
}

form.addEventListener("submit", addTransaction);