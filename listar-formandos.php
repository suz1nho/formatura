<?php
// Headers CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Responder a requisições OPTIONS (preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Incluir configuração do banco
require_once 'config.php';

try {
    // Buscar apenas formandos (is_convidado = 0)
    $sql = "SELECT id, nome, curso FROM cadastros WHERE is_convidado = 0 ORDER BY nome ASC";
    $conn = getConnection();
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $formandos = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Formatar nomes dos cursos
    foreach ($formandos as &$formando) {
        $formando['curso_formatado'] = ucfirst($formando['curso']);
    }
    
    echo json_encode([
        'success' => true,
        'formandos' => $formandos
    ]);
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Erro ao buscar formandos',
        'details' => $e->getMessage()
    ]);
}
?>
