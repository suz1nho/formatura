<?php
// Headers CORS
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=utf-8');

require_once 'config.php';

$testes = [];

// Teste 1: Conexão com banco
try {
    $conn->query("SELECT 1");
    $testes['conexao'] = ['status' => 'OK', 'mensagem' => 'Conexão com banco estabelecida'];
} catch (PDOException $e) {
    $testes['conexao'] = ['status' => 'ERRO', 'mensagem' => $e->getMessage()];
}

// Teste 2: Verificar se tabela existe
try {
    $stmt = $conn->query("SHOW TABLES LIKE 'cadastros'");
    if ($stmt->rowCount() > 0) {
        $testes['tabela'] = ['status' => 'OK', 'mensagem' => 'Tabela cadastros existe'];
    } else {
        $testes['tabela'] = ['status' => 'ERRO', 'mensagem' => 'Tabela cadastros não encontrada'];
    }
} catch (PDOException $e) {
    $testes['tabela'] = ['status' => 'ERRO', 'mensagem' => $e->getMessage()];
}

// Teste 3: Verificar colunas da tabela
try {
    $stmt = $conn->query("DESCRIBE cadastros");
    $colunas = $stmt->fetchAll(PDO::FETCH_COLUMN);
    
    $colunasEsperadas = ['id', 'nome', 'is_convidado', 'curso', 'serie', 'convidado_por', 'data_cadastro'];
    $colunasFaltando = array_diff($colunasEsperadas, $colunas);
    
    if (empty($colunasFaltando)) {
        $testes['colunas'] = ['status' => 'OK', 'mensagem' => 'Todas as colunas estão presentes', 'colunas' => $colunas];
    } else {
        $testes['colunas'] = [
            'status' => 'ERRO', 
            'mensagem' => 'Colunas faltando: ' . implode(', ', $colunasFaltando),
            'colunas_existentes' => $colunas,
            'colunas_faltando' => $colunasFaltando
        ];
    }
} catch (PDOException $e) {
    $testes['colunas'] = ['status' => 'ERRO', 'mensagem' => $e->getMessage()];
}

// Teste 4: Contar registros
try {
    $stmt = $conn->query("SELECT COUNT(*) as total, SUM(is_convidado = 0) as formandos, SUM(is_convidado = 1) as convidados FROM cadastros");
    $counts = $stmt->fetch(PDO::FETCH_ASSOC);
    $testes['registros'] = [
        'status' => 'OK',
        'total' => $counts['total'],
        'formandos' => $counts['formandos'],
        'convidados' => $counts['convidados']
    ];
} catch (PDOException $e) {
    $testes['registros'] = ['status' => 'ERRO', 'mensagem' => $e->getMessage()];
}

// Teste 5: Verificar se há formandos para listar
try {
    $stmt = $conn->query("SELECT id, nome, curso FROM cadastros WHERE is_convidado = 0 LIMIT 5");
    $formandos = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $testes['formandos'] = [
        'status' => 'OK',
        'quantidade' => count($formandos),
        'exemplos' => $formandos
    ];
} catch (PDOException $e) {
    $testes['formandos'] = ['status' => 'ERRO', 'mensagem' => $e->getMessage()];
}

echo json_encode([
    'success' => true,
    'testes' => $testes,
    'instrucoes' => 'Se algum teste falhou, verifique o arquivo INSTRUCOES_INSTALACAO.md'
], JSON_PRETTY_PRINT);
?>
