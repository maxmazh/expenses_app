const CURRENCY = ' руб.';
const STATUS_GOOD = 'все хорошо';
const STATUS_BAD = 'все плохо';
const STATUS_BAD_CLASSNAME = 'status_red';
const POPUP_OPENED_CLASSNAME = 'popup_open';
const LABEL_LIMIT = 'limit';
const LABEL_EXPENSES = 'expenses';

const inputExpensesNode = document.querySelector('.js_expenses_input');
const categoryInputNode = document.querySelector('.js_category_input');
const buttonNode = document.querySelector('.js_expenses_button');
const spendingList = document.querySelector('.js_spending_list');
const sumNode = document.querySelector('.js_expenses_sum');
const limitNode = document.querySelector('.js_limit');
const statusNode = document.querySelector('.js_expenses_status');
const resetNode = document.querySelector('.js_reset_button');

const popupNode = document.querySelector('.js_popup');
const btnOpenNode = document.querySelector('.js_limit_btn');
const popupContentNode = document.querySelector('.js_popup_content');
const btnCloseNode = document.querySelector('.js_popup_btn_closelimit');
const popupInputNode  = document.querySelector('.js_popup_input_limit');
const btnSetLimit = document.querySelector('.js_popup_btn_limit');

const limitFromStroage = localStorage.getItem(LABEL_LIMIT);
const expensesLocalStr = localStorage.getItem(LABEL_EXPENSES);
const expensesLocal = JSON.parse(expensesLocalStr);

let LIMIT = 10000;
let expenses = [];

if (Array.isArray(expensesLocal)) {
    expenses = expensesLocal;
    rendedList(expenses);
    renderStatus(expenses);
    sumNode.innerText = calculateExpenses(expenses) + CURRENCY;
}

buttonNode.addEventListener('click', function() {
    const expense = getExpenseFromUser();

    if (!expense) {
        return;
    }
    
    trackExpense(expense);
    rendedList(expenses);
    sumNode.innerText = calculateExpenses(expenses) + CURRENCY;
    renderStatus(expenses);
});

function trackExpense(expense) {
    expenses.push(expense);
    const expensesLocal = JSON.stringify(expenses);
    localStorage.setItem(LABEL_EXPENSES, expensesLocal);
}

function getExpenseFromUser() {
    if (!inputExpensesNode.value) {
        alert('введите число');
        return null;
    }

    const expense1 = parseInt(inputExpensesNode.value);
    const expense2 = getSelectedCategory();

    const expense = { amount: expense1, category: expense2 };
    console.log(expense);

    clearInput();

    return expense;
}

function getSelectedCategory() {
    if (categoryInputNode.value === 'Категория') {
        return '';
    }

    return categoryInputNode.value;
}

function initLimit() {
    if (!limitFromStroage) {
        return;
    }

    LIMIT = parseInt(limitFromStroage);
    limitNode.innerText = limitFromStroage + CURRENCY;
    renderStatus(expenses);
}

function clearInput() {
    inputExpensesNode.value = '';
    categoryInputNode.value = 'Категория';
}

function calculateExpenses(expenses) {
    let sum = 0;

    for (let i = 0; i < expenses.length; i++) {
        sum += expenses[i].amount;
    }

    return sum;
}

function rendedList(expenses) {
    spendingList.innerHTML = '';
    
    if (!expenses || expenses.length === 0) {
        spendingList.innerHTML = '';
        return;
    }
    
    const ol = document.createElement('ol');
    expenses.forEach(element => {
        const li = document.createElement('li');
        li.textContent = `${element.amount}${CURRENCY} - ${element.category}`;
        ol.appendChild(li);
    });
    spendingList.appendChild(ol);
}
    // let expensesListHTML = '';

    // expenses.forEach(element => {
    //     const elementHTML = `<li>${element.amount}${CURRENCY} - ${element.category}</li>`;
    //     expensesListHTML += elementHTML;
    // });

    // spendingList.innerHTML = `<ol>${expensesListHTML}</ol>`;
// }

function renderStatus(expenses) {
    const sum = calculateExpenses(expenses);

    if (sum <= LIMIT) {
        statusNode.innerText = STATUS_GOOD;
        statusNode.classList.contains(STATUS_BAD_CLASSNAME);
        statusNode.classList.remove(STATUS_BAD_CLASSNAME);
    } else {
        statusNode.innerText = `${STATUS_BAD} (-${sum - LIMIT} руб)`;
        statusNode.classList.add(STATUS_BAD_CLASSNAME);
    }
}

function limitHandler() {
    const newLimit = popupInputNode.value.trim();
    const newLimitValue = parseInt(newLimit);

    if (!newLimitValue) {
        alert('введите число');
        return;
    }

    limitNode.innerText = newLimitValue;
    LIMIT = newLimitValue;

    localStorage.setItem(LABEL_LIMIT, newLimitValue);

    limitNode.innerText = LIMIT + CURRENCY;

    popupInputNode.value = '';

    renderStatus(expenses);
    togglePopup();
}

function togglePopup() {
    popupNode.classList.toggle(POPUP_OPENED_CLASSNAME);
    // bodyNode.classList.toggle(BODY_FIXED_CLASSNAME);
}

resetNode.addEventListener('click', function() {
    expenses = [];
    sumNode.innerText = calculateExpenses(expenses) + CURRENCY;
    rendedList(expenses);
    renderStatus(expenses);
    localStorage.removeItem(LABEL_EXPENSES);
});

popupNode.addEventListener('click', (event) => {
    const isClickOutsideContent = !event.composedPath().includes(popupContentNode)

    if (isClickOutsideContent) {
        togglePopup();
    }
})

initLimit();
btnOpenNode.addEventListener('click', togglePopup);
btnCloseNode.addEventListener('click', togglePopup);
btnSetLimit.addEventListener('click', limitHandler);