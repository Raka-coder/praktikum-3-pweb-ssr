<?php

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Methods: DELETE');

if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method tidak diizinkan.']);
    exit;
}

include_once '../config/Database.php';
include_once '../models/Mahasiswa.php';

 $database = new Database();
 $db = $database->getConnection();
 $mahasiswa = new Mahasiswa($db);


 $jsonInput = file_get_contents("php://input");

 $data = json_decode($jsonInput, true);

if (isset($data['id']) && !empty($data['id'])) {
    $id = $data['id'];
} else {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'ID tidak ditemukan di body request.']);
    exit;
}

 $mahasiswa->id = $id;

if ($mahasiswa->delete()) {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Mahasiswa berhasil dihapus.']);
} else {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Gagal menghapus mahasiswa.']);
}