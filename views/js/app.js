/**
 * Main Application Entry Point
 * Initializes all modules and handles global state
 */

// Global state for current mahasiswa data
window.currentMahasiswaData = [];

/**
 * Initialize the application
 */
function initApp() {
    // Initialize form and table modules
    initForm();
    initTable();

    // Load initial data
    loadMahasiswa();

    // Expose functions globally for inline onclick handlers
    window.editMahasiswa = editMahasiswa;
    window.handleEditClick = handleEditClick;
    window.handleDeleteClick = handleDeleteClick;
    window.resetForm = resetForm;
}

/**
 * Override loadMahasiswa to store data globally
 */
const originalLoadMahasiswa = loadMahasiswa;
loadMahasiswa = async function() {
    // Show loading state
    tableBody.innerHTML = `
        <tr>
            <td colspan="7" class="text-center py-12">
                <div class="flex flex-col items-center gap-3">
                    <i data-feather="loader" class="w-8 h-8 text-slate-300 animate-spin"></i>
                    <span class="text-slate-500 text-sm">Memuat data...</span>
                </div>
            </td>
        </tr>
    `;
    feather.replace();

    const data = await fetchMahasiswa();
    window.currentMahasiswaData = data;
    renderTable(data);
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', initApp);
