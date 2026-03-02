<?php

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Methods: PUT');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method tidak diizinkan.']);
    exit;
}

include_once '../config/Database.php';
include_once '../models/Mahasiswa.php';

$database = new Database();
$db = $database->getConnection();
$mahasiswa = new Mahasiswa($db);

$data = json_decode(file_get_contents('php://input'));

if (empty($data->id) || empty($data->npm) || empty($data->nama) || empty($data->jurusan)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Data tidak lengkap.']);
    exit;
}

$mahasiswa->id = $data->id;
$mahasiswa->npm = $data->npm;
$mahasiswa->nama = $data->nama;
$mahasiswa->jurusan = $data->jurusan;
$mahasiswa->jenis_kelamin = $data->jenis_kelamin ?? '';
$mahasiswa->tempat_lahir = $data->tempat_lahir ?? '';
$mahasiswa->tanggal_lahir = $data->tanggal_lahir ?? '';
$mahasiswa->alamat = $data->alamat ?? '';
$mahasiswa->kode_pos = $data->kode_pos ?? '';

if ($mahasiswa->update()) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Data mahasiswa berhasil diperbarui.'
    ]);
} else {
    http_response_code(503);
    echo json_encode([
        'success' => false,
        'message' => 'Gagal memperbarui data.'
    ]);
}
