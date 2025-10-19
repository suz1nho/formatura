<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=utf-8');

// Teste simples para verificar se o PHP está funcionando
echo json_encode([
    'status' => 'ok',
    'message' => 'Servidor PHP está funcionando!',
    'php_version' => phpversion(),
    'timestamp' => date('Y-m-d H:i:s')
]);
?>
