<?php
// Headers CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Tratar requisições OPTIONS (CORS preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Iniciar sessão
session_start();

// Verificar se está logado
$logado = isset($_SESSION['admin_logado']) && $_SESSION['admin_logado'] === true;

// Verificar timeout (30 minutos)
if ($logado && isset($_SESSION['login_time'])) {
    $timeout = 30 * 60; // 30 minutos em segundos
    if (time() - $_SESSION['login_time'] > $timeout) {
        // Sessão expirada
        session_destroy();
        $logado = false;
    }
}

echo json_encode([
    'logado' => $logado
]);
?>
