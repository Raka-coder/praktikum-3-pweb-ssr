// Form State
let isEditMode = false;

// Form Elements
const form = document.getElementById('mahasiswa-form');
const formTitle = document.getElementById('form-title');
const btnSubmit = document.getElementById('btn-submit');
const btnCancel = document.getElementById('btn-cancel');

// Input Elements
const inputId = document.getElementById('mhs-id');
const inputNpm = document.getElementById('npm');
const inputNama = document.getElementById('nama');
const inputJurusan = document.getElementById('jurusan');

/**
 * Initialize form event listeners
 */
function initForm() {
    form.addEventListener('submit', handleFormSubmit);
    btnCancel.addEventListener('click', resetForm);
}

/**
 * Handle form submission (Create & Update)
 * @param {Event} e
 */
async function handleFormSubmit(e) {
    e.preventDefault();

    const formData = getFormData();

    if (isEditMode) {
        await handleUpdate(formData);
    } else {
        await handleCreate(formData);
    }
}

/**
 * Get form data as object
 * @returns {Object}
 */
function getFormData() {
    const jenisKelaminRadio = document.querySelector('input[name="jenis_kelamin"]:checked');
    
    return {
        id: inputId.value,
        npm: inputNpm.value.trim(),
        nama: inputNama.value.trim(),
        jurusan: inputJurusan.value,
        jenis_kelamin: jenisKelaminRadio ? jenisKelaminRadio.value : '',
        tempat_lahir: document.getElementById('tempat_lahir').value.trim(),
        tanggal_lahir: document.getElementById('tanggal_lahir').value,
        alamat: document.getElementById('alamat').value.trim(),
        kode_pos: document.getElementById('kode_pos').value.trim(),
    };
}

/**
 * Handle create operation
 * @param {Object} data
 */
async function handleCreate(data) {
    const result = await createMahasiswa(data);
    if (result.success) {
        resetForm();
        loadMahasiswa();
    }
}

/**
 * Handle update operation
 * @param {Object} data
 */
async function handleUpdate(data) {
    const result = await updateMahasiswa(data);
    if (result.success) {
        resetForm();
        loadMahasiswa();
    }
}

/**
 * Set form to edit mode with data
 * @param {Object} mhs - Mahasiswa data
 */
function editMahasiswa(mhs) {
    isEditMode = true;
    inputId.value = mhs.id;
    inputNpm.value = mhs.npm;
    inputNama.value = mhs.nama;
    inputJurusan.value = mhs.jurusan;

    // Set jenis kelamin radio
    if (mhs.jenis_kelamin) {
        const radio = document.querySelector(`input[name="jenis_kelamin"][value="${mhs.jenis_kelamin}"]`);
        if (radio) radio.checked = true;
    }

    // Set other fields
    document.getElementById('tempat_lahir').value = mhs.tempat_lahir || '';
    document.getElementById('tanggal_lahir').value = mhs.tanggal_lahir || '';
    document.getElementById('alamat').value = mhs.alamat || '';
    document.getElementById('kode_pos').value = mhs.kode_pos || '';

    // Update UI
    formTitle.textContent = 'Edit Mahasiswa';
    btnSubmit.innerHTML = '<i data-feather="save" class="w-5 h-5"></i><span>Update Data</span>';
    btnCancel.style.display = 'inline-flex';
    
    // Re-initialize feather icons
    feather.replace();

    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Reset form to default state
 */
function resetForm() {
    isEditMode = false;
    inputId.value = '';
    inputNpm.value = '';
    inputNama.value = '';
    inputJurusan.value = '';

    // Reset radio buttons
    document.querySelectorAll('input[name="jenis_kelamin"]').forEach(radio => {
        radio.checked = false;
    });

    // Reset other fields
    document.getElementById('tempat_lahir').value = '';
    document.getElementById('tanggal_lahir').value = '';
    document.getElementById('alamat').value = '';
    document.getElementById('kode_pos').value = '';

    // Update UI
    formTitle.textContent = 'Tambah Mahasiswa';
    btnSubmit.innerHTML = '<i data-feather="plus-circle" class="w-5 h-5"></i><span>Tambah Data</span>';
    btnCancel.style.display = 'none';
    
    // Re-initialize feather icons
    feather.replace();
}
