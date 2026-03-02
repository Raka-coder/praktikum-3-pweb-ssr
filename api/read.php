<?php

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Methods: GET');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['message' => 'Method tidak diizinkan.']);
    exit;
}

include_once '../config/Database.php';
include_once '../models/Mahasiswa.php';

$database = new Database();
$db = $database->getConnection();
$mahasiswa = new Mahasiswa($db);

$stmt = $mahasiswa->read();
$num = $stmt->rowCount();

if ($num > 0) {
    $mhs_arr = [];
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        extract($row);
        $mhs_item = [
            'id' => $id,
            'nama' => $nama,
            'npm' => $npm,
            'jurusan' => $jurusan,
            'jenis_kelamin' => $jenis_kelamin ?? '',
            'tempat_lahir' => $tempat_lahir ?? '',
            'tanggal_lahir' => $tanggal_lahir ?? '',
            'alamat' => $alamat ?? '',
            'kode_pos' => $kode_pos ?? ''
        ];
        array_push($mhs_arr, $mhs_item);
    }
    http_response_code(200);
    echo json_encode($mhs_arr);
} else {
    http_response_code(200);
    echo json_encode([]);
}
