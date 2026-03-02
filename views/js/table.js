// Table Elements
const tableBody = document.getElementById('table-body');
const emptyMessage = document.getElementById('empty-message');
const btnRefresh = document.getElementById('btn-refresh');
const totalDataBadge = document.getElementById('total-data');

/**
 * Initialize table event listeners
 */
function initTable() {
    btnRefresh.addEventListener('click', loadMahasiswa);
}

/**
 * Load and render mahasiswa data
 */
async function loadMahasiswa() {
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
    renderTable(data);
}

/**
 * Render table with mahasiswa data
 * @param {Array} data - Mahasiswa array
 */
function renderTable(data) {
    if (data.length === 0) {
        tableBody.innerHTML = '';
        emptyMessage.classList.remove('hidden');
        emptyMessage.style.display = 'block';
        if (totalDataBadge) {
            totalDataBadge.textContent = '0 Data';
        }
        feather.replace();
        return;
    }

    emptyMessage.style.display = 'none';
    emptyMessage.classList.add('hidden');
    
    // Update total data badge
    if (totalDataBadge) {
        totalDataBadge.classList.remove('hidden');
        totalDataBadge.textContent = `${data.length} Data`;
    }

    tableBody.innerHTML = data
        .map((mhs, index) => createTableRow(mhs, index))
        .join('');

    // Initialize feather icons for new elements
    feather.replace();
}

/**
 * Create table row HTML
 * @param {Object} mhs - Mahasiswa object
 * @param {number} index - Row index
 * @returns {string}
 */
function createTableRow(mhs, index) {
    const jenisKelaminBadge = mhs.jenis_kelamin 
        ? `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
            mhs.jenis_kelamin === 'Laki-laki' 
                ? 'bg-blue-100 text-blue-700' 
                : 'bg-pink-100 text-pink-700'
        }">
            ${mhs.jenis_kelamin === 'Laki-laki' ? '♂' : '♀'} ${mhs.jenis_kelamin}
        </span>`
        : '<span class="text-slate-400">-</span>';

    const tempatTglLahir = (mhs.tempat_lahir || mhs.tanggal_lahir)
        ? `${mhs.tempat_lahir || ''}${mhs.tempat_lahir && mhs.tanggal_lahir ? ', ' : ''}${formatDate(mhs.tanggal_lahir)}`
        : '<span class="text-slate-400">-</span>';

    return `
        <tr class="hover:bg-slate-50 transition-colors duration-150 group border-b border-slate-100 last:border-b-0">
            <td class="px-6 py-4 text-sm text-slate-700 text-center" data-label="No">${index + 1}</td>
            <td class="px-6 py-4" data-label="NPM">
                <span class="inline-flex items-center px-2.5 py-1.5 rounded-md text-sm font-medium bg-slate-100 text-slate-800">
                    ${escapeHtml(mhs.npm)}
                </span>
            </td>
            <td class="px-6 py-4" data-label="Nama">
                <span class="text-sm font-medium text-slate-900">${escapeHtml(mhs.nama)}</span>
            </td>
            <td class="px-6 py-4 hidden md:table-cell" data-label="Jurusan">
                <span class="text-sm text-slate-700">${escapeHtml(mhs.jurusan)}</span>
            </td>
            <td class="px-6 py-4 hidden lg:table-cell" data-label="Jenis Kelamin">
                ${jenisKelaminBadge}
            </td>
            <td class="px-6 py-4 hidden xl:table-cell" data-label="Tempat, Tgl Lahir">
                <span class="text-sm text-slate-700">${tempatTglLahir}</span>
            </td>
            <td class="px-6 py-4 text-center" data-label="Aksi">
                <div class="flex items-center justify-center gap-2">
                    <button
                        class="btn btn-edit inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-200 transition-colors duration-200 focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
                        onclick="handleEditClick(${mhs.id})"
                        title="Edit"
                    >
                        <i data-feather="edit-2" class="w-4 h-4"></i>
                        <span class="hidden sm:inline">Edit</span>
                    </button>
                    <button
                        class="btn btn-delete inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition-colors duration-200 focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
                        onclick="handleDeleteClick(${mhs.id})"
                        title="Hapus"
                    >
                        <i data-feather="trash-2" class="w-4 h-4"></i>
                        <span class="hidden sm:inline">Hapus</span>
                    </button>
                </div>
            </td>
        </tr>
    `;
}

/**
 * Handle edit button click
 * @param {number} id - Mahasiswa ID
 */
function handleEditClick(id) {
    const mhs = window.currentMahasiswaData?.find(m => m.id == id);
    if (mhs) {
        editMahasiswa(mhs);
    }
}

/**
 * Handle delete button click with confirmation
 * @param {number} id - Mahasiswa ID
 */
async function handleDeleteClick(id) {
    const confirmed = confirm('Yakin ingin menghapus data ini?');
    if (!confirmed) return;

    const result = await deleteMahasiswa(id);
    if (result.success) {
        // Reset form if deleting the currently edited item
        if (isEditMode && inputId.value == id) {
            resetForm();
        }
        loadMahasiswa();
    }
}

/**
 * Format date to Indonesian locale
 * @param {string} dateString
 * @returns {string}
 */
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

/**
 * Get initials from name
 * @param {string} name
 * @returns {string}
 */
function getInitials(name) {
    if (!name) return '?';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}
