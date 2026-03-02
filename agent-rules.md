Pada kode php ini sudah ada fitur CRUD dan terdapat update entitas pada table yaitu:

CREATE TABLE mahasiswa (
id INTEGER PRIMARY KEY AUTO_INCREMENT,
nama VARCHAR(100),
npm CHAR(12),
jurusan VARCHAR(50)
);

// Update Entitas
ALTER TABLE mahasiswa
ADD COLUMN jenis_kelamin ENUM('Laki-laki', 'Perempuan') AFTER jurusan,
ADD COLUMN tempat_lahir VARCHAR(50) AFTER jenis_kelamin,
ADD COLUMN tanggal_lahir DATE AFTER tempat_lahir,
ADD COLUMN alamat TEXT AFTER tanggal_lahir,
ADD COLUMN kode_pos CHAR(5) AFTER alamat;

Pastikan codebase php yang ada di sesuaikan dengan entitas baru yang akan dibuat, CRUD harus tetap berfungsi dengan baik.

Berikutnya lakukan styling UI menggunakan tailwind 4 yang sudah di insert pada index.html dengan CDN, buat tampilan lebih modern dan mudah digunakan dengan theme light, responsive dan mobile friendly.

Gunakan Feather Icons untuk icon pada UI.

Sesuaikan logic pada app.js agar bisa berjalan dengan baik, pecahkan beberapa fungsi, simpan pada direktori /views/js/.

Gunakan styling warna yang sudah di set di pada style.css untuk konsistensi tampilan