<?php

class Mahasiswa
{
    public $id;
    public $nama;
    public $npm;
    public $jurusan;
    public $jenis_kelamin;
    public $tempat_lahir;
    public $tanggal_lahir;
    public $alamat;
    public $kode_pos;
    private $conn;
    private $table_name = 'mahasiswa';

    public function __construct($db)
    {
        $this->conn = $db;
    }

    public function read()
    {
        $query = 'SELECT * FROM ' . $this->table_name . ' ORDER BY id DESC';
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function create()
    {
        $query = 'INSERT INTO ' . $this->table_name . ' 
            (npm, nama, jurusan, jenis_kelamin, tempat_lahir, tanggal_lahir, alamat, kode_pos)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
        $stmt = $this->conn->prepare($query);
        if ($stmt->execute([
            $this->npm,
            $this->nama,
            $this->jurusan,
            $this->jenis_kelamin,
            $this->tempat_lahir,
            $this->tanggal_lahir,
            $this->alamat,
            $this->kode_pos
        ])) {
            return true;
        }
        return false;
    }

    public function update()
    {
        $query = 'UPDATE ' . $this->table_name . ' 
            SET npm = ?, nama = ?, jurusan = ?, jenis_kelamin = ?, 
                tempat_lahir = ?, tanggal_lahir = ?, alamat = ?, kode_pos = ? 
            WHERE id = ?';
        $stmt = $this->conn->prepare($query);
        if ($stmt->execute([
            $this->npm,
            $this->nama,
            $this->jurusan,
            $this->jenis_kelamin,
            $this->tempat_lahir,
            $this->tanggal_lahir,
            $this->alamat,
            $this->kode_pos,
            $this->id
        ])) {
            return true;
        }
        return false;
    }

    public function delete()
    {
        $query = 'DELETE FROM ' . $this->table_name . ' WHERE id = ?';
        $stmt = $this->conn->prepare($query);
        if ($stmt->execute([$this->id])) {
            return true;
        }
        return false;
    }
}
