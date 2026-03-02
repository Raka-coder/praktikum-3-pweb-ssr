# Kampus API

REST API sederhana untuk manajemen data mahasiswa menggunakan PHP dan PDO.

## 📋 Fitur

- ✅ **Create** - Tambah data mahasiswa
- ✅ **Read** - Lihat semua data mahasiswa
- ✅ **Update** - Update data mahasiswa
- ✅ **Delete** - Hapus data mahasiswa
- ✅ **Web Interface** - UI modern dengan form dan tabel interaktif

## 🛠️ Requirements

- PHP >= 8.0
- MySQL / MariaDB
- XAMPP (recommended)
- Composer

## 📦 Instalasi

1. Clone atau download project ini ke folder `htdocs` XAMPP:
   ```
   C:\xampp\htdocs\kampus
   ```

2. Buat database `kampus` di phpMyAdmin:
   ```sql
   CREATE DATABASE kampus;
   ```

3. Buat tabel `mahasiswa`:
   ```sql
   CREATE TABLE mahasiswa (
       id INTEGER PRIMARY KEY AUTO_INCREMENT,
       nama VARCHAR(100),
       npm CHAR(12),
       jurusan VARCHAR(50),
       jenis_kelamin ENUM('Laki-laki', 'Perempuan'),
       tempat_lahir VARCHAR(50),
       tanggal_lahir DATE,
       alamat TEXT,
       kode_pos CHAR(5)
   );
   ```

4. Install dependencies:
   ```bash
   composer install
   ```

5. Sesuaikan konfigurasi database di `config/Database.php` jika diperlukan.

## 🚀 API Endpoints

| Method | Endpoint         | Deskripsi              |
|--------|------------------|------------------------|
| GET    | `/api/read.php`  | Ambil semua data       |
| POST   | `/api/create.php`| Tambah data baru       |
| PUT    | `/api/update.php`| Update data existing   |
| DELETE | `/api/delete.php`| Hapus data             |

### Contoh Request

**GET - Read All**
```bash
curl http://localhost/kampus/api/read.php
```

**POST - Create**
```bash
curl -X POST http://localhost/kampus/api/create.php \
  -H "Content-Type: application/json" \
  -d '{"npm":"12345","nama":"John Doe","jurusan":"Informatika"}'
```

**PUT - Update**
```bash
curl -X PUT http://localhost/kampus/api/update.php \
  -H "Content-Type: application/json" \
  -d '{"id":"1","npm":"12345","nama":"John Doe","jurusan":"Sistem Informasi"}'
```

**DELETE - Delete**
```bash
curl -X DELETE "http://localhost/kampus/api/delete.php?id=1"
```

## 🧹 Code Formatting

Project ini menggunakan **PHP-CS-Fixer** untuk formatting kode secara otomatis.

### Commands

| Command | Deskripsi |
|---------|-----------|
| `composer format` | Format semua file PHP |
| `composer format:dry` | Preview perubahan tanpa menyimpan |
| `vendor/bin/php-cs-fixer fix` | Direct command |

### Usage

```bash
# Format semua file
composer format

# Cek perubahan tanpa apply
composer format:dry
```

### VS Code Setup (Optional)

1. Install extension: **PHP CS Fixer**
2. Tambahkan ke `settings.json`:
   ```json
   {
     "editor.formatOnSave": true,
     "[php]": {
       "editor.defaultFormatter": "junstyle.php-cs-fixer"
     }
   }
   ```

## 🌐 Web Interface

Akses aplikasi web di browser:

```
http://localhost/kampus/index.html
```

## 📁 Struktur Folder

```
kampus/
├── api/                    # REST API endpoints
│   ├── create.php
│   ├── delete.php
│   ├── read.php
│   └── update.php
├── config/
│   └── Database.php       # Konfigurasi database
├── models/
│   └── Mahasiswa.php      # Model mahasiswa
├── views/
│   ├── css/
│   │   └── style.css      # Styling
│   └── js/
│       ├── api.js         # API helper functions
│       ├── app.js         # Main application logic
│       ├── form.js        # Form handling
│       ├── table.js       # Table rendering
│       └── utils.js       # Utility functions
├── index.html             # Web interface
├── .php-cs-fixer.dist.php # Config formatter
├── .prettierrc            # Prettier config
├── composer.json
└── README.md
```

Dibuat untuk keperluan pembelajaran praktikum CRUD dengan REST API menggunakan PHP dan PDO.
