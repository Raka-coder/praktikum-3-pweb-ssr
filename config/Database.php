<?php

class Database
{
    public $conn;
    private $host = 'localhost';
    private $db_name = 'kampus';
    private $username = 'root';
    private $password = '';
    public function getConnection()
    {
        $this->conn = null;
        try {
            $this->conn = new PDO('mysql:host=' . $this->host . ';dbname=' .
                $this->db_name, $this->username, $this->password);
            $this->conn->setAttribute(
                PDO::ATTR_ERRMODE,
                PDO::ERRMODE_EXCEPTION
            );
        } catch (PDOException $exception) {

            echo 'Koneksi Gagal: ' . $exception->getMessage();
        }
        return $this->conn;
    }
}
