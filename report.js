const reportForm = document.getElementById("report-form");
const fromDate = document.getElementById("from-date");
const toDate = document.getElementById("to-date");

const reportExpenses =
    JSON.parse(localStorage.getItem("expenses")) || [];

const totalExpense = document.getElementById("report-total-expense");
const categoryReport = document.getElementById("category-report");
const highestCategory = document.getElementById("highest-category");
const reportTransactions = document.getElementById("report-transactions");

const filterButtons = document.querySelectorAll(".filter-btn");

console.log(reportExpenses);
function displayReport(expenses){
    let total= 0;
    expenses.forEach(function(item){
        total += Number(item.amount);
    });
    totalExpense.textContent = `₹${total}`;


    categoryReport.innerHTML ="";
    const categoryTotals = {};
    expenses.forEach(function(item){
        if (categoryTotals[item.category]){
            categoryTotals[item.category] += Number(item.amount);
        }
        else{
            categoryTotals[item.category] = Number(item.amount);
        }
    });
    for(let category in categoryTotals){
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${category}</td>
            <td>₹${categoryTotals[category]}</td>
        `;
        categoryReport.appendChild(row);
    }

    highestCategory.innerHTML ="";
    let highestAmount = 0;
    let highestExpenseCategory = "";
    for(let category in categoryTotals){
        if(categoryTotals[category]> highestAmount){
            highestAmount = categoryTotals[category];
            highestExpenseCategory = category;
        }
    }
    if(highestExpenseCategory !== ""){
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${highestExpenseCategory}</td>
            <td>₹${highestAmount}</td>
        `;
        highestCategory.appendChild(row);
    }
    
    reportTransactions.innerHTML = "";
    expenses.forEach(function(item){
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.category}</td>
            <td>₹${item.amount}</td>
            <td>${item.date}</td>
        `;
        reportTransactions.appendChild(row);
    });
}
function getThisMonthExpenses(expenses){
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    return expenses.filter(function(item){
        const expenseDate = new Date(item.date);
        return(
            expenseDate.getMonth() === currentMonth &&
            expenseDate.getFullYear() === currentYear
        );
    });
}

function getLastMonthExpenses(expenses){
    const today = new Date();
    let month = today.getMonth() - 1;
    let year = today.getFullYear();
    if(month < 0){
        month = 11;
        year--;
    }
    return expenses.filter(function(item){
        const expenseDate = new Date(item.date);
        return(
            expenseDate.getMonth() === month &&
            expenseDate.getFullYear() === year
        );
    });
}
function getThisWeekExpenses(expenses){
    const today = new Date();
    const firstDay = new Date(today);
    firstDay.setDate(today.getDate()-today.getDay());
    const lastDay = new Date(firstDay);
    lastDay.setDate(firstDay.getDate()+6);
    return expenses.filter(function(item){
        const expenseDate = new Date(item.date);
        return expenseDate >= firstDay &&
               expenseDate <= lastDay;
    });
}

function getLastWeekExpenses(expenses){
    const today = new Date();
    const firstDay = new Date(today);
    firstDay.setDate(today.getDate()-today.getDay()-7);
    const lastDay = new Date(firstDay);
    lastDay.setDate(firstDay.getDate()+6);
    return expenses.filter(function(item){
        const expenseDate = new Date(item.date);
        return expenseDate >= firstDay &&
               expenseDate <= lastDay;
    });
}

filterButtons.forEach(function(button){
    button.addEventListener("click",function(){
        const filter = button.dataset.filter;
        let filteredExpenses = [];
        if (filter === "thisMonth"){
            filteredExpenses = getThisMonthExpenses(reportExpenses);
        }
        else if(filter === "lastMonth"){
            filteredExpenses = getLastMonthExpenses(reportExpenses);
        }
        else if(filter === "thisWeek"){
            filteredExpenses = getThisWeekExpenses(reportExpenses);
        }
        else if(filter === "lastWeek"){
            filteredExpenses = getLastWeekExpenses(reportExpenses);
        }
        displayReport(filteredExpenses);
    });
});

function getCustomExpenses(expenses,from,to){
    return expenses.filter(function(item){
        const expenseDate = new Date(item.date);
        return(
            expenseDate >= from &&
            expenseDate <= to
        );
    });
}

reportForm.addEventListener("submit",function(event){
    event.preventDefault();
    const from = new Date(fromDate.value);
    const to = new Date(toDate.value);
    if(fromDate.value === "" || toDate.value === ""){
        alert("Please select both dates.");
        return;
    }
    if(from > to){
        alert("From Date cannot be after To Date.");
        return;
    }
    const filteredExpenses = getCustomExpenses(
        reportExpenses,
        from,
        to
    );
    displayReport(filteredExpenses);
    reportTransactions.scrollIntoView({
        behavior:"smooth",
        block:"start"
    });
});
displayReport(reportExpenses);