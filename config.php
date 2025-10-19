<?php
// Configuração do banco de dados
define('DB_HOST', '127.0.0.1');
define('DB_NAME', 'formatura_if_goiano');
define('DB_USER', 'root'); // Altere para seu usuário MySQL
define('DB_PASS', '1234'); // Altere para sua senha MySQL

// Configuração de email
define('EMAIL_DESTINO', 'formaturaurutai@gmail.com');
define('EMAIL_SENHA', '29soares89');

// Criar conexão
function getConnection() {
    try {
        $conn = new PDO(
            "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false
            ]
        );
        return $conn;
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            'error' => 'Erro na conexão com o banco de dados',
            'details' => $e->getMessage()
        ]);
        exit;
    }
}
?>
