const API = '/api';
let user = JSON.parse(localStorage.getItem('et_user')) || null;
let budget = 5000;
let expenses = [];
let chartInstance = null;

// Views
const views = ['login-view', 'dashboard-view', 'add-view', 'chart-view', 'history-view'];

// Init
document.addEventListener('DOMContentLoaded', () => {
    if (user) {
        initializeUser();
    } else {
        navigateTo('login-view');
    }
    document.getElementById('add-date').valueAsDate = new Date();
});

async function initializeUser() {
    await Promise.all([loadExpenses(), loadBudget()]);
    navigateTo('dashboard-view');
}

// Navigation
function navigateTo(viewId) {
    views.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
    });
    const view = document.getElementById(viewId);
    if (view) view.classList.remove('hidden');

    if (viewId === 'dashboard-view') renderDashboard();
    if (viewId === 'chart-view') renderChart();
    if (viewId === 'history-view') renderHistory();
}

// Login
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const res = await fetch(API + '/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (!res.ok) throw new Error('Invalid Credentials');

        user = await res.json();
        localStorage.setItem('et_user', JSON.stringify(user));

        await initializeUser();
    } catch (err) {
        alert(err.message);
    }
});

function logout() {
    localStorage.removeItem('et_user');
    user = null;
    expenses = [];
    navigateTo('login-view');
}

// Data Loading
async function loadExpenses() {
    if (!user) return;
    try {
        const res = await fetch(`${API}/expenses?email=${encodeURIComponent(user.email)}`);
        expenses = await res.json();
    } catch (err) { console.error(err); }
}

async function loadBudget() {
    if (!user) return;
    try {
        const res = await fetch(`${API}/auth/budget?email=${encodeURIComponent(user.email)}`);
        budget = await res.json();
    } catch (err) { console.error(err); }
}

// Budget Input
document.getElementById('dashboard-budget').addEventListener('change', async (e) => {
    const newBudget = parseFloat(e.target.value) || 0;
    try {
        await fetch(API + '/auth/budget', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: user.email, amount: newBudget })
        });
        budget = newBudget;
        renderDashboard();
    } catch (err) { console.error("Failed to save budget"); }
});

// Add Expense
document.getElementById('add-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const expense = {
        date: document.getElementById('add-date').value,
        description: document.getElementById('add-desc').value,
        amount: parseFloat(document.getElementById('add-amount').value),
        email: user.email
    };

    try {
        const res = await fetch(API + '/expenses', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(expense)
        });

        if (res.ok) {
            alert('Expense Added!');
            document.getElementById('add-desc').value = '';
            document.getElementById('add-amount').value = '';
            await loadExpenses();
            navigateTo('dashboard-view');
        }
    } catch (err) {
        alert('Failed to add expense');
    }
});

// Render Functions
function renderDashboard() {
    document.getElementById('user-display').textContent = user.email;
    document.getElementById('dashboard-budget').value = budget;

    const totalSpent = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
    const remaining = budget - totalSpent;

    document.getElementById('dash-spent').textContent = '₹' + totalSpent.toFixed(2);
    const remEl = document.getElementById('dash-remaining');
    remEl.textContent = '₹' + remaining.toFixed(2);

    // logic to style red if over budget
    if (remaining < 0) {
        remEl.classList.remove('val-remaining');
        remEl.classList.add('val-danger');
    } else {
        remEl.classList.remove('val-danger');
        remEl.classList.add('val-remaining');
    }

    renderPreview();
}

function renderPreview() {
    const list = document.getElementById('recent-preview-list');
    if (!list) return;
    list.innerHTML = '';

    const sorted = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);

    if (sorted.length === 0) {
        list.innerHTML = '<p style="text-align:center; color: var(--text-secondary); font-size: 0.9rem; padding: 1rem;">No activity yet.</p>';
        return;
    }

    sorted.forEach(exp => {
        list.appendChild(createExpenseRow(exp));
    });
}

function renderHistory() {
    const list = document.getElementById('history-list');
    list.innerHTML = '';

    const sorted = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

    if (sorted.length === 0) {
        list.innerHTML = '<div style="text-align:center; padding: 2rem; color: var(--text-secondary);">No transactions found.</div>';
        return;
    }

    sorted.forEach(exp => {
        list.appendChild(createExpenseRow(exp));
    });
}

function createExpenseRow(exp) {
    const div = document.createElement('div');
    div.className = 'expense-item';

    // Choose icon based on keywords
    let icon = 'fa-receipt';
    const desc = (exp.description || '').toLowerCase();
    if (desc.includes('food') || desc.includes('burger') || desc.includes('pizza') || desc.includes('lunch') || desc.includes('dinner')) icon = 'fa-utensils';
    else if (desc.includes('uber') || desc.includes('taxi') || desc.includes('fuel') || desc.includes('gas') || desc.includes('transport')) icon = 'fa-car';
    else if (desc.includes('movie') || desc.includes('cinema') || desc.includes('film') || desc.includes('netflix')) icon = 'fa-film';
    else if (desc.includes('grocer') || desc.includes('mart') || desc.includes('vegetable')) icon = 'fa-basket-shopping';
    else if (desc.includes('rent') || desc.includes('house') || desc.includes('bill')) icon = 'fa-house';
    else if (desc.includes('phone') || desc.includes('internet') || desc.includes('wifi')) icon = 'fa-wifi';
    else if (desc.includes('flight') || desc.includes('hotel') || desc.includes('trip')) icon = 'fa-plane';

    div.innerHTML = `
        <div style="display:flex; align-items:center;">
            <div class="expense-icon"><i class="fa-solid ${icon}"></i></div>
            <div class="expense-details">
                <div class="expense-name">${exp.description}</div>
                <div class="expense-date-sm">${exp.date || 'N/A'}</div>
            </div>
        </div>
        <div style="display:flex; align-items:center;">
            <div class="expense-value">-₹${(exp.amount || 0).toFixed(2)}</div>
            <button class="delete-action" onclick="deleteExpense(${exp.id})" title="Delete"><i class="fa-solid fa-trash"></i></button>
        </div>
    `;
    return div;
}

async function deleteExpense(id) {
    if (!confirm('Delete this expense?')) return;
    try {
        await fetch(`${API}/expenses/${id}`, { method: 'DELETE' });
        await loadExpenses();
        // Determine which view we are on to update appropriately, but re-rendering everything is safe
        renderDashboard();
        renderHistory();
    } catch (err) { console.error(err); }
}

function renderChart() {
    const ctx = document.getElementById('expenseChart');
    if (!ctx) return;

    const groups = {};
    expenses.forEach(e => {
        const d = e.date || 'Unknown';
        groups[d] = (groups[d] || 0) + e.amount;
    });

    const labels = Object.keys(groups).sort();
    const data = labels.map(l => groups[l]);

    if (chartInstance) chartInstance.destroy();

    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Spending (₹)',
                data: data,
                backgroundColor: '#38bdf8',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
                x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
            },
            plugins: { legend: { display: false }, tooltip: { bodyColor: '#fff', titleColor: '#fff', backgroundColor: 'rgba(15, 23, 42, 0.9)' } }
        }
    });
}
window.deleteExpense = deleteExpense;
window.logout = logout;
window.navigateTo = navigateTo;
