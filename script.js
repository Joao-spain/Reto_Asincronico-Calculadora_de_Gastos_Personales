const expenseForm = document.getElementById('expense-form');
const descriptionInput = document.getElementById('description');
const categorySelect = document.getElementById('category');
const amountInput = document.getElementById('amount');
const expenseList = document.getElementById('expense-list');
const totalAmountSpan = document.getElementById('total-amount');
const errorMessage = document.getElementById('error-message');
const themeToggleBtn = document.getElementById('theme-toggle');

let expenses = [];

// --- MANEJO DE TEMA (CLARO/OSCURO) ---

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark-theme');
  themeToggleBtn.textContent = 'Modo Claro';
}

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  
  const isDark = document.body.classList.contains('dark-theme');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeToggleBtn.textContent = isDark ? 'Modo Claro' : 'Modo Oscuro';
});

// --- VALIDACIONES Y FUNCIONALIDAD PRINCIPAL ---

function validateInputs(description, amount) {
  if (description.trim() === '') {
    return 'La descripción no puede estar vacía.';
  }
  if (isNaN(amount) || amount <= 0) {
    return 'El monto debe ser un número mayor a 0.';
  }
  return null;
}

function updateTotal() {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  totalAmountSpan.textContent = total.toFixed(2);
}

function renderExpenses() {
  expenseList.innerHTML = '';

  expenses.forEach((expense) => {
    const li = document.createElement('li');
    li.className = 'expense-item';

    li.innerHTML = `
      <div>
        <strong>${expense.description}</strong> 
        <small>(${expense.category})</small> - $${expense.amount.toFixed(2)}
      </div>
      <button class="btn-delete" data-id="${expense.id}">Eliminar</button>
    `;

    expenseList.appendChild(li);
  });

  updateTotal();
}

// --- EVENTOS DEL DOM ---

expenseForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const description = descriptionInput.value;
  const category = categorySelect.value;
  const amount = parseFloat(amountInput.value);

  const error = validateInputs(description, amount);
  if (error) {
    errorMessage.textContent = error;
    return;
  }

  errorMessage.textContent = '';

  const newExpense = {
    id: Date.now(),
    description: description.trim(),
    category,
    amount
  };

  expenses.push(newExpense);
  renderExpenses();

  expenseForm.reset();
});

expenseList.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-delete')) {
    const idToDelete = Number(e.target.getAttribute('data-id'));
    
    expenses = expenses.filter(expense => expense.id !== idToDelete);
    
    renderExpenses();
  }
});