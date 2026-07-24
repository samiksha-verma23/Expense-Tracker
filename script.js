const expenseForm = document.getElementById("expense-form");
const submitButton = expenseForm.querySelector("button[type='submit']");
const expenseName = document.getElementById("expense-name");
const category = document.getElementById("category");
const expenseAmount = document.getElementById("expense-amount");
const expenseDate = document.getElementById("expense-date");
const expenseList = document.getElementById("expense-list");
const totalIncome = document.getElementById("total-income");
const totalExpense = document.getElementById("total-expense");
const currentBalance = document.getElementById("current-balance");
const incomeForm = document.getElementById("income-form");
const incomeSource = document.getElementById("income-source");
const incomeAmount = document.getElementById("income-amount");

let income = 0;
let expense = 0;
let balance = 0;
let expenses =[];
let editIndex = -1;

function saveToLocalStorage(){

    localStorage.setItem("income", income);
    localStorage.setItem("expense", expense);
    localStorage.setItem("balance", balance);
    localStorage.setItem("expenses", JSON.stringify(expenses));

}

function updateSummary() {

    balance = income - expense;

    totalIncome.textContent = `₹${income}`;
    totalExpense.textContent = `₹${expense}`;
    currentBalance.textContent = `₹${balance}`;

}

function addExpenseToTable(expenseData){
    const row = document.createElement("tr");
    row.innerHTML=`
        <td>${expenseData.name}</td>
        <td>${expenseData.category}</td>
        <td>₹${expenseData.amount}</td>
        <td>${expenseData.date}</td>
        <td>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </td>
    `;
    expenseList.appendChild(row);
    const deleteButton = row.querySelector(".delete-btn");
    const editButton = row.querySelector(".edit-btn");

    editButton.addEventListener("click",function(){
        expenseName.value = expenseData.name;
        category.value = expenseData.category;
        expenseAmount.value = expenseData.amount;
        expenseDate.value = expenseData.date;
        editIndex = expenses.indexOf(expenseData);
        submitButton.textContent = "Update Expense";
    });

    deleteButton.addEventListener("click",function(){
        if (!confirm("Are you sure you want to delete this expense?")) {
             return;
        }
        expense = expense -expenseData.amount;
        updateSummary();
        expenses = expenses.filter(function(item){
            return !(
                item.name === expenseData.name &&
                item.category === expenseData.category &&
                item.amount === expenseData.amount &&
                item.date === expenseData.date
            );
        });
        saveToLocalStorage();
        row.remove();
    });
}
// ---------------------------
// Income Event Listener
// ---------------------------
incomeForm.addEventListener("submit",function(event){
    event.preventDefault();
    const amount = Number(incomeAmount.value);
    income = income + amount;
    updateSummary();
    saveToLocalStorage();
    incomeForm.reset();
});

// ---------------------------
// Expense Event Listener
// ---------------------------
expenseForm.addEventListener("submit",function(event){
    event.preventDefault();
    const name = expenseName.value;
    const expenseCategory = category.value;
    const amount = Number(expenseAmount.value);
    const selectedDate = new Date(expenseDate.value);

    const date = selectedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
    });
    const expenseData ={
        name: name,
        category: expenseCategory,
        amount: amount,
        date: date
    };

    if (editIndex === -1){
        expenses.push(expenseData);
        expense +=amount;
        addExpenseToTable(expenseData);
    }else{
        expense-= expenses[editIndex].amount;
        expense += amount;
        expenses[editIndex] = expenseData;
        editIndex = -1;
        submitButton.textContent = "Add Expense";
        renderExpenses();
    }
    updateSummary();
    saveToLocalStorage();

    expenseForm.reset();
});

function renderExpenses() {

    expenseList.innerHTML = "";

    expenses.forEach(function(expenseData) {
        addExpenseToTable(expenseData);
    });

}

// ============================
// Load Saved Data
// ============================
const savedIncome = localStorage.getItem("income");
const savedExpense = localStorage.getItem("expense");
const savedBalance = localStorage.getItem("balance");
if (savedIncome !== null && savedExpense !== null && savedBalance !== null) {
    income = Number(savedIncome);
    expense = Number(savedExpense);
    updateSummary();
}

const savedExpenses = JSON.parse(localStorage.getItem("expenses"));
if(savedExpenses){
    expenses = savedExpenses;
}
renderExpenses();