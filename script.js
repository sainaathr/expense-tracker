let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let budget = localStorage.getItem("budget") || 0;

document.getElementById("expenseForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const expense = {
    date: document.getElementById("date").value,
    category: document.getElementById("category").value,
    amount: parseFloat(document.getElementById("amount").value),
    note: document.getElementById("note").value
  };

  expenses.push(expense);
  saveData();
  displayExpenses(expenses);
  this.reset();
});

function saveData() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function setBudget() {
  budget = document.getElementById("budget").value;
  localStorage.setItem("budget", budget);
  alert("Budget saved!");
}

function displayExpenses(data) {
  const list = document.getElementById("expenseList");
  list.innerHTML = "";

  data.forEach(exp => {
    const li = document.createElement("li");
    li.textContent = `${exp.date} | ${exp.category} | ₹${exp.amount} | ${exp.note}`;
    list.appendChild(li);
  });

  calculateSummary(data);
}

function calculateSummary(data) {
  let total = 0;
  let categories = {};

  data.forEach(exp => {
    total += exp.amount;

    if (!categories[exp.category]) {
      categories[exp.category] = 0;
    }
    categories[exp.category] += exp.amount;
  });

  document.getElementById("totalExpense").textContent = "Total: ₹" + total;

  if (budget && total > budget) {
    document.getElementById("warning").textContent = "⚠ Budget Exceeded!";
    document.getElementById("warning").style.color = "red";
  } else {
    document.getElementById("warning").textContent = "";
  }

  const catList = document.getElementById("categoryList");
  catList.innerHTML = "";

  for (let cat in categories) {
    const li = document.createElement("li");
    li.textContent = `${cat}: ₹${categories[cat]}`;
    catList.appendChild(li);
  }
}

function filterExpenses() {
  const month = document.getElementById("filterMonth").value;
  const category = document.getElementById("filterCategory").value;

  let filtered = expenses.filter(exp => {
    let match = true;

    if (month) {
      match = exp.date.startsWith(month);
    }

    if (category && exp.category !== category) {
      match = false;
    }

    return match;
  });

  displayExpenses(filtered);
}

displayExpenses(expenses);
