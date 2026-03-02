// Toast Elements
const toast = document.getElementById('toast');
let toastTimeout = null;

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {string} type - Toast type: 'success', 'error', 'info', 'warning'
 */
function showToast(message, type = 'info') {
    // Clear existing timeout
    if (toastTimeout) {
        clearTimeout(toastTimeout);
    }

    // Icon mapping
    const icons = {
        success: 'check-circle',
        error: 'alert-circle',
        info: 'info',
        warning: 'alert-triangle'
    };

    // Color mapping for icons
    const iconColors = {
        success: 'text-emerald-600',
        error: 'text-red-600',
        info: 'text-blue-600',
        warning: 'text-amber-600'
    };

    // Border color mapping
    const borderColors = {
        success: 'border-l-emerald-500',
        error: 'border-l-red-500',
        info: 'border-l-blue-500',
        warning: 'border-l-amber-500'
    };

    const icon = icons[type] || icons.info;
    const iconColor = iconColors[type] || iconColors.info;
    const borderColor = borderColors[type] || borderColors.info;

    // Update toast content
    const toastInner = toast.querySelector('div');
    toastInner.className = `flex items-center gap-3 px-5 py-4 rounded-xl shadow-xl border border-l-4 ${borderColor} bg-white`;
    toastInner.innerHTML = `
        <i data-feather="${icon}" class="w-5 h-5 ${iconColor}"></i>
        <span class="font-medium text-slate-800">${escapeHtml(message)}</span>
    `;

    // Re-initialize feather icon
    feather.replace();

    // Show toast
    toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');

    // Auto hide after 3 seconds
    toastTimeout = setTimeout(() => {
        hideToast();
    }, 3000);
}

/**
 * Hide toast notification
 */
function hideToast() {
    toast.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
    toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
}

/**
 * Escape HTML to prevent XSS
 * @param {string} text
 * @returns {string}
 */
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Debounce function
 * @param {Function} func
 * @param {number} wait
 * @returns {Function}
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Format currency to IDR
 * @param {number} amount
 * @returns {string}
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}
