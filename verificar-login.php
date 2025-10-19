<?php
// Headers CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Tratar requisições OPTIONS (CORS preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Iniciar sessão
session_start();

// Senha do administrador
define('SENHA_ADMIN', 'admin_123@FT_aib');

// Verificar método
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Método não permitido'
    ]);
    exit();
}

// Obter dados do POST
$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!isset($data['senha'])) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Senha não fornecida'
    ]);
    exit();
}

$senha = $data['senha'];

// Verificar senha
if ($senha === SENHA_ADMIN) {
    // Senha correta - criar sessão
    $_SESSION['admin_logado'] = true;
    $_SESSION['login_time'] = time();
    
    echo json_encode([
        'success' => true,
        'message' => 'Login realizado com sucesso'
    ]);
} else {
    // Senha incorreta
    echo json_encode([
        'success' => false,
        'message' => 'Senha incorreta'
    ]);
}
?>
