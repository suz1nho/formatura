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

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $conn = getConnection();
        
        $sql = "SELECT id, nome, is_convidado, curso, serie, convidado_por, data_hora
                FROM cadastros
                ORDER BY nome ASC";

        $stmt = $conn->query($sql);
        $cadastros = $stmt->fetchAll();

        $resultado = [];
        foreach ($cadastros as $cadastro) {
            $parse["nome"] = null;

            if ($cadastro['is_convidado'] == 1 && isset($cadastro["convidado_por"])) {
                $sql_convidador = "SELECT id, nome FROM cadastros WHERE id = " . $cadastro["convidado_por"] . " ORDER BY nome ASC ";

                $stmt_convidador = $conn->query($sql_convidador);
                $cadastros_convidador = $stmt_convidador->fetchAll();
                $parse["nome"] = $cadastros_convidador[0]["nome"];
            }
            $temp = array();

            $temp['id'] = $cadastro['id'];
            $temp['nome'] = $cadastro['nome'];
            $temp['isConvidado'] = (bool)$cadastro['is_convidado'];
            $temp['curso'] = $cadastro['curso'];
            $temp['serie'] = $cadastro['serie'];
            $temp['convidadoPor'] = $parse["nome"];
            $temp['dataHora'] = $cadastro['data_hora'];

            array_push($resultado, $temp);
        }

        echo json_encode($resultado);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Erro ao buscar cadastros: ' . $e->getMessage()]);
    }
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Método não permitido']);
}
?>