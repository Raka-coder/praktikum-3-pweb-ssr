// API Configuration
const API_BASE = 'api';

/**
 * Fetch all mahasiswa data
 * @returns {Promise<Array>}
 */
async function fetchMahasiswa() {
    try {
        const response = await fetch(`${API_BASE}/read.php`);
        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('Error loading data:', error);
        showToast('Gagal memuat data', 'error');
        return [];
    }
}

/**
 * Create new mahasiswa
 * @param {Object} data - Mahasiswa data
 * @returns {Promise<Object>}
 */
async function createMahasiswa(data) {
    try {
        const response = await fetch(`${API_BASE}/create.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showToast('Data berhasil ditambahkan!', 'success');
            return { success: true };
        } else {
            showToast(result.message || 'Gagal menambah data', 'error');
            return { success: false, message: result.message };
        }
    } catch (error) {
        console.error('Error creating data:', error);
        showToast('Terjadi kesalahan', 'error');
        return { success: false, error: error.message };
    }
}

/**
 * Update mahasiswa
 * @param {Object} data - Mahasiswa data with id
 * @returns {Promise<Object>}
 */
async function updateMahasiswa(data) {
    try {
        const response = await fetch(`${API_BASE}/update.php`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showToast('Data berhasil diupdate!', 'success');
            return { success: true };
        } else {
            showToast(result.message || 'Gagal update data', 'error');
            return { success: false, message: result.message };
        }
    } catch (error) {
        console.error('Error updating data:', error);
        showToast('Terjadi kesalahan', 'error');
        return { success: false, error: error.message };
    }
}

/**
 * Delete mahasiswa
 * @param {number} id - Mahasiswa ID
 * @returns {Promise<Object>}
 */
async function deleteMahasiswa(id) {
    try {
        const response = await fetch(`${API_BASE}/delete.php?id=${id}`, {
            method: 'DELETE',
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showToast('Data berhasil dihapus!', 'success');
            return { success: true };
        } else {
            showToast(result.message || 'Gagal menghapus data', 'error');
            return { success: false, message: result.message };
        }
    } catch (error) {
        console.error('Error deleting data:', error);
        showToast('Terjadi kesalahan', 'error');
        return { success: false, error: error.message };
    }
}
