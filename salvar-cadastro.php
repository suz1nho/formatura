<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        http_response_code(400);
        echo json_encode(['error' => 'JSON inválido: ' . json_last_error_msg()]);
        exit;
    }
    
    $nome = trim($data['nome'] ?? '');
    $isConvidado = $data['isConvidado'] ?? false;
    $curso = $data['curso'] ?? null;
    $serie = $data['serie'] ?? null;
    $convidadoPor = $data['convidadoPor'] ?? null; // Novo campo
    
    // Validação
    if (empty($nome)) {
        http_response_code(400);
        echo json_encode(['error' => 'Nome é obrigatório']);
        exit;
    }
    
    if ($isConvidado && empty($convidadoPor)) {
        http_response_code(400);
        echo json_encode(['error' => 'Selecione o aluno que te convidou']);
        exit;
    }
    
    if (!$isConvidado && (empty($curso) || empty($serie))) {
        http_response_code(400);
        echo json_encode(['error' => 'Curso e série são obrigatórios para formandos']);
        exit;
    }
    
    try {
        $conn = getConnection();
        
        $sql = "INSERT INTO cadastros (nome, is_convidado, curso, serie, convidado_por) VALUES (:nome, :is_convidado, :curso, :serie, :convidado_por)";
        $stmt = $conn->prepare($sql);
        $stmt->execute([
            ':nome' => $nome,
            ':is_convidado' => $isConvidado ? 1 : 0,
            ':curso' => $curso,
            ':serie' => $serie,
            ':convidado_por' => $convidadoPor
        ]);
        
        $cadastroId = $conn->lastInsertId();
        
        $nomeFormando = null;
        if ($isConvidado && $convidadoPor) {
            $sqlFormando = "SELECT nome FROM cadastros WHERE id = :id";
            $stmtFormando = $conn->prepare($sqlFormando);
            $stmtFormando->execute([':id' => $convidadoPor]);
            $formando = $stmtFormando->fetch(PDO::FETCH_ASSOC);
            $nomeFormando = $formando ? $formando['nome'] : null;
        }
        
        // Enviar email
        //enviarEmail($nome, $isConvidado, $curso, $serie, $nomeFormando);
        
        echo json_encode([
            'success' => true,
            'id' => $cadastroId,
            'message' => 'Cadastro realizado com sucesso!'
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode([
            'error' => 'Erro ao salvar cadastro',
            'details' => $e->getMessage()
        ]);
    }
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Método não permitido']);
}

function enviarEmail($nome, $isConvidado, $curso, $serie, $nomeFormando = null) {
    $tipo = $isConvidado ? 'Convidado' : 'Formando';
    $cursoTexto = $curso ? getCursoNome($curso) : '-';
    $serieTexto = $serie ?? '-';
    $convidadoPorTexto = $nomeFormando ? $nomeFormando : '-';
    
    $assunto = "Novo Cadastro - Formatura IF Goiano 2025";
    $mensagem = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #2d5016; color: white; padding: 20px; text-align: center; }
            .content { background: #f9f9f9; padding: 20px; }
            .info { margin: 10px 0; }
            .label { font-weight: bold; color: #2d5016; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>Novo Cadastro - Formatura IF Goiano 2025</h2>
            </div>
            <div class='content'>
                <div class='info'><span class='label'>Nome:</span> {$nome}</div>
                <div class='info'><span class='label'>Tipo:</span> {$tipo}</div>
                <div class='info'><span class='label'>Curso:</span> {$cursoTexto}</div>
                <div class='info'><span class='label'>Série:</span> {$serieTexto}</div>
                " . ($isConvidado ? "<div class='info'><span class='label'>Convidado por:</span> {$convidadoPorTexto}</div>" : "") . "
                <div class='info'><span class='label'>Data/Hora:</span> " . date('d/m/Y H:i:s') . "</div>
            </div>
        </div>
    </body>
    </html>
    ";
    
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: noreply@ifgoiano.edu.br" . "\r\n";
    
    // Enviar email
    mail(EMAIL_DESTINO, $assunto, $mensagem, $headers);
}

function getCursoNome($curso) {
    $cursos = [
        'agropecuaria' => 'Agropecuária',
        'informatica' => 'Informática',
        'biotecnologia' => 'Biotecnologia'
    ];
    return $cursos[$curso] ?? $curso;
}
?>
