// Elementos do DOM
const form = document.getElementById("cadastroForm")
const radioButtons = document.querySelectorAll('input[name="isConvidado"]')
const nomeGroup = document.getElementById("nomeGroup")
const convidadoFields = document.getElementById("convidadoFields") // Novo campo
const formandoFields = document.getElementById("formandoFields")
const submitBtn = document.getElementById("submitBtn")
const messageDiv = document.getElementById("message")

const searchFormando = document.getElementById("searchFormando")
const formandosList = document.getElementById("formandosList")
const convidadoPorInput = document.getElementById("convidadoPor")
const selectedFormandoDiv = document.getElementById("selectedFormando")
const selectedFormandoNome = document.getElementById("selectedFormandoNome")
const selectedFormandoCurso = document.getElementById("selectedFormandoCurso")
const clearFormandoBtn = document.getElementById("clearFormando")

// Variável para controlar se é convidado
let isConvidado = null
let formandos = [] // Array para armazenar formandos

async function carregarFormandos() {
  try {
    console.log("[v0] Iniciando carregamento de formandos...")
    const response = await fetch("listar-formandos.php")
    console.log("[v0] Response status:", response.status)

    const result = await response.json()
    console.log("[v0] Response data:", result)

    if (result.success) {
      formandos = result.formandos
      console.log("[v0] Formandos carregados com sucesso:", formandos.length)

      if (formandos.length === 0) {
        console.warn("[v0] AVISO: Nenhum formando encontrado no banco de dados!")
        showMessage("Nenhum formando cadastrado ainda. Cadastre um formando primeiro.", "error")
      }
    } else {
      console.error("[v0] Erro ao carregar formandos:", result.error)
      showMessage("Erro ao carregar lista de formandos: " + result.error, "error")
    }
  } catch (error) {
    console.error("[v0] Erro ao carregar formandos:", error)
    showMessage("Erro ao conectar com o servidor para carregar formandos.", "error")
  }
}

function filtrarFormandos(termo) {
  if (!termo || termo.length < 2) {
    formandosList.style.display = "none"
    return
  }

  const termoLower = termo.toLowerCase()
  const filtrados = formandos.filter(
    (f) => f.nome.toLowerCase().includes(termoLower) || f.curso.toLowerCase().includes(termoLower),
  )

  if (filtrados.length === 0) {
    formandosList.innerHTML = '<div class="formando-item-empty">Nenhum aluno encontrado</div>'
    formandosList.style.display = "block"
    return
  }

  formandosList.innerHTML = filtrados
    .map(
      (f) => `
    <div class="formando-item" data-id="${f.id}" data-nome="${f.nome}" data-curso="${f.curso_formatado}">
      <div class="formando-item-nome">${f.nome}</div>
      <div class="formando-item-curso">${f.curso_formatado}</div>
    </div>
  `,
    )
    .join("")

  formandosList.style.display = "block"

  // Adicionar event listeners aos itens
  document.querySelectorAll(".formando-item").forEach((item) => {
    item.addEventListener("click", () => {
      selecionarFormando(item.dataset.id, item.dataset.nome, item.dataset.curso)
    })
  })
}

function selecionarFormando(id, nome, curso) {
  convidadoPorInput.value = id
  selectedFormandoNome.textContent = nome
  selectedFormandoCurso.textContent = curso

  searchFormando.style.display = "none"
  formandosList.style.display = "none"
  selectedFormandoDiv.style.display = "flex"
}

clearFormandoBtn.addEventListener("click", () => {
  convidadoPorInput.value = ""
  searchFormando.value = ""
  searchFormando.style.display = "block"
  selectedFormandoDiv.style.display = "none"
  formandosList.style.display = "none"
})

searchFormando.addEventListener("input", (e) => {
  filtrarFormandos(e.target.value)
})

document.addEventListener("click", (e) => {
  if (!searchFormando.contains(e.target) && !formandosList.contains(e.target)) {
    formandosList.style.display = "none"
  }
})

// Event listeners para os radio buttons
radioButtons.forEach((radio) => {
  radio.addEventListener("change", (e) => {
    isConvidado = e.target.value === "true"

    // Mostrar campo de nome
    nomeGroup.style.display = "block"

    if (isConvidado) {
      convidadoFields.style.display = "block"
      formandoFields.style.display = "none"

      // Carregar formandos se ainda não carregou
      if (formandos.length === 0) {
        carregarFormandos()
      }

      convidadoPorInput.setAttribute("required", "required")
      document.getElementById("curso").removeAttribute("required")
      document.getElementById("serie").removeAttribute("required")
    } else {
      convidadoFields.style.display = "none"
      formandoFields.style.display = "block"

      convidadoPorInput.removeAttribute("required")
      document.getElementById("curso").setAttribute("required", "required")
      document.getElementById("serie").setAttribute("required", "required")
    }

    // Mostrar botão de submit
    submitBtn.style.display = "block"
  })
})

// Submit do formulário
form.addEventListener("submit", async (e) => {
  e.preventDefault()

  // Desabilitar botão
  submitBtn.disabled = true
  submitBtn.textContent = "Cadastrando..."

  // Coletar dados
  const nome = document.getElementById("nome").value.trim()
  const curso = isConvidado ? null : document.getElementById("curso").value
  const serie = isConvidado ? null : document.getElementById("serie").value
  const convidadoPor = isConvidado ? convidadoPorInput.value : null // Novo campo

  // Validação
  if (!nome) {
    showMessage("Por favor, preencha seu nome.", "error")
    submitBtn.disabled = false
    submitBtn.textContent = "Confirmar Cadastro"
    return
  }

  if (isConvidado && !convidadoPor) {
    showMessage("Por favor, selecione o aluno que te convidou.", "error")
    submitBtn.disabled = false
    submitBtn.textContent = "Confirmar Cadastro"
    return
  }

  if (!isConvidado && (!curso || !serie)) {
    showMessage("Por favor, preencha curso e série.", "error")
    submitBtn.disabled = false
    submitBtn.textContent = "Confirmar Cadastro"
    return
  }

  // Preparar dados
  const cadastro = {
    nome,
    isConvidado,
    curso,
    serie,
    convidadoPor, // Incluir ID do formando
  }

  try {
    console.log("[v0] Enviando cadastro:", cadastro)

    const response = await fetch("salvar-cadastro.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cadastro),
    })

    console.log("[v0] Response status:", response.status)

    const result = await response.json()
    console.log("[v0] Response data:", result)

    if (response.ok && result.success) {
      // Redirecionar para página de sucesso
      window.location.href = "sucesso.html"
    } else {
      const errorMsg = result.error || "Erro ao realizar cadastro. Tente novamente."
      const details = result.details ? `\n\nDetalhes: ${result.details}` : ""
      showMessage(errorMsg + details, "error")
      submitBtn.disabled = false
      submitBtn.textContent = "Confirmar Cadastro"
    }
  } catch (error) {
    console.error("[v0] Erro completo:", error)
    showMessage(
      "Erro ao conectar com o servidor. Verifique se:\n" +
        "1. O servidor PHP está rodando (XAMPP/WAMP)\n" +
        "2. Os arquivos estão na pasta htdocs\n" +
        "3. O banco de dados foi criado\n\n" +
        "Erro técnico: " +
        error.message,
      "error",
    )
    submitBtn.disabled = false
    submitBtn.textContent = "Confirmar Cadastro"
  }
})

// Função para mostrar mensagens
function showMessage(text, type) {
  messageDiv.textContent = text
  messageDiv.className = `message ${type}`
  messageDiv.style.display = "block"

  setTimeout(() => {
    messageDiv.style.display = "none"
  }, 5000)
}
