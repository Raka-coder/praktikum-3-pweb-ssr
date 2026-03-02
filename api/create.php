<?php

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['message' => 'Method tidak diizinkan.']);
    exit;
}

include_once '../config/Database.php';
include_once '../models/Mahasiswa.php';

$database = new Database();
$db = $database->getConnection();
$mahasiswa = new Mahasiswa($db);

$data = json_decode(file_get_contents('php://input'));

if (!empty($data->npm) && !empty($data->nama) && !empty($data->jurusan)) {
    $mahasiswa->npm = $data->npm;
    $mahasiswa->nama = $data->nama;
    $mahasiswa->jurusan = $data->jurusan;
    $mahasiswa->jenis_kelamin = $data->jenis_kelamin ?? '';
    $mahasiswa->tempat_lahir = $data->tempat_lahir ?? '';
    $mahasiswa->tanggal_lahir = $data->tanggal_lahir ?? '';
    $mahasiswa->alamat = $data->alamat ?? '';
    $mahasiswa->kode_pos = $data->kode_pos ?? '';

    if ($mahasiswa->create()) {
        http_response_code(201);
        echo json_encode([
            'success' => true,
            'message' => 'Mahasiswa berhasil ditambahkan.'
        ]);
    } else {
        http_response_code(503);
        echo json_encode([
            'success' => false,
            'message' => 'Gagal menambahkan mahasiswa.'
        ]);
    }
} else {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Data tidak lengkap. NPM, Nama, dan Jurusan wajib diisi.'
    ]);
}
