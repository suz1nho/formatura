// Variáveis globais
let cadastros = []
let cadastrosFiltrados = []

// Elementos do DOM
const searchInput = document.getElementById("searchName")
const filterTipo = document.getElementById("filterTipo")
const filterCurso = document.getElementById("filterCurso")
const cadastrosList = document.getElementById("cadastrosList")
const exportBtn = document.getElementById("exportBtn")
const logoutBtn = document.getElementById("logoutBtn")

// Carregar cadastros ao iniciar
document.addEventListener("DOMContentLoaded", async () => {
  // Verificar se está logado
  const logado = await verificarSessao()
  if (!logado) {
    window.location.href = "login-admin.html"
    return
  }

  carregarCadastros()

  // Event listeners para filtros
  searchInput.addEventListener("input", aplicarFiltros)
  filterTipo.addEventListener("change", aplicarFiltros)
  filterCurso.addEventListener("change", aplicarFiltros)
  exportBtn.addEventListener("click", exportarCSV)
  logoutBtn.addEventListener("click", fazerLogout)
})

// Carregar cadastros do servidor
async function carregarCadastros() {
  try {
    const response = await fetch("listar-cadastros.php")

    if (!response.ok) {
      throw new Error("Erro ao carregar cadastros")
    }

    cadastros = await response.json()
    cadastrosFiltrados = [...cadastros]

    atualizarEstatisticas()
    renderizarCadastros()
  } catch (error) {
    console.error("Erro ao carregar cadastros:", error)
    cadastrosList.innerHTML = `
            <div class="empty-state">
                <p style="color: var(--error);">Erro ao carregar cadastros. Verifique a conexão com o banco de dados.</p>
            </div>
        `
  }
}

// Aplicar filtros
function aplicarFiltros() {
  const searchTerm = searchInput.value.toLowerCase()
  const tipoFiltro = filterTipo.value
  const cursoFiltro = filterCurso.value

  cadastrosFiltrados = cadastros.filter((cadastro) => {
    // Filtro por nome
    const matchNome = cadastro.nome.toLowerCase().includes(searchTerm)

    // Filtro por tipo
    let matchTipo = true
    if (tipoFiltro === "formando") {
      matchTipo = !cadastro.isConvidado
    } else if (tipoFiltro === "convidado") {
      matchTipo = cadastro.isConvidado
    }

    // Filtro por curso
    let matchCurso = true
    if (cursoFiltro !== "todos") {
      matchCurso = cadastro.curso === cursoFiltro
    }

    return matchNome && matchTipo && matchCurso
  })

  // Ordenar alfabeticamente
  cadastrosFiltrados.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"))

  renderizarCadastros()
}

// Atualizar estatísticas
function atualizarEstatisticas() {
  const total = cadastros.length
  const formandos = cadastros.filter((c) => !c.isConvidado).length
  const convidados = cadastros.filter((c) => c.isConvidado).length

  document.getElementById("totalCadastros").textContent = total
  document.getElementById("totalFormandos").textContent = formandos
  document.getElementById("totalConvidados").textContent = convidados
}

// Renderizar lista de cadastros
function renderizarCadastros() {
  document.getElementById("cadastrosCount").textContent = cadastrosFiltrados.length

  if (cadastrosFiltrados.length === 0) {
    cadastrosList.innerHTML = `
            <div class="empty-state">
                <svg class="icon-large" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
                <p>Nenhum cadastro encontrado</p>
            </div>
        `
    return
  }

  const html = cadastrosFiltrados
    .map((cadastro) => {
      console.log("[v0] Cadastro:", cadastro.nome, "convidadoPor:", cadastro.convidadoPor)

      const tipo = cadastro.isConvidado ? "Convidado" : "Formando"
      const badgeClass = cadastro.isConvidado ? "badge-convidado" : "badge-formando"
      const cursoNome = getCursoNome(cadastro.curso)
      const dataFormatada = formatarData(cadastro.dataHora)

      return `
            <div class="cadastro-item">
                <div class="cadastro-info">
                    <div class="cadastro-header">
                        <h3 class="cadastro-nome">${cadastro.nome}</h3>
                        <span class="badge ${badgeClass}">${tipo}</span>
                    </div>
                    <div class="cadastro-details">
                        ${
                          !cadastro.isConvidado
                            ? `
                            <span><strong>Curso:</strong> ${cursoNome}</span>
                            <span><strong>Série:</strong> ${cadastro.serie}</span>
                        `
                            : `
                            ${cadastro.convidadoPor ? `<span style="color: var(--primary); font-weight: 500;"><strong>Convidado por:</strong> ${cadastro.convidadoPor}</span>` : '<span style="color: var(--error);"><strong>Convidado por:</strong> Não informado</span>'}
                        `
                        }
                        <span><strong>Cadastrado em:</strong> ${dataFormatada}</span>
                    </div>
                </div>
            </div>
        `
    })
    .join("")

  cadastrosList.innerHTML = html
}

// Exportar para CSV
function exportarCSV() {
  const headers = ["Nome", "Tipo", "Curso", "Série", "Convidado Por", "Data/Hora"]
  const rows = cadastrosFiltrados.map((c) => [
    c.nome,
    c.isConvidado ? "Convidado" : "Formando",
    getCursoNome(c.curso),
    c.serie || "-",
    c.convidadoPor || "-",
    formatarData(c.dataHora),
  ])

  const csvContent = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")

  const blob = new Blob(["\ufeff" + csvContent], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)

  link.setAttribute("href", url)
  link.setAttribute("download", `cadastros-formatura-${new Date().toISOString().split("T")[0]}.csv`)
  link.style.visibility = "hidden"

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Funções auxiliares
function getCursoNome(curso) {
  if (!curso) return "-"
  const cursos = {
    agropecuaria: "Agropecuária",
    informatica: "Informática",
    biotecnologia: "Biotecnologia",
  }
  return cursos[curso] || curso
}

function formatarData(dataHora) {
  const data = new Date(dataHora)
  return data.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

async function verificarSessao() {
  try {
    const response = await fetch("verificar-sessao.php")
    const data = await response.json()
    return data.logado
  } catch (error) {
    console.error("Erro ao verificar sessão:", error)
    return false
  }
}

async function fazerLogout() {
  try {
    await fetch("logout.php", { method: "POST" })
    window.location.href = "login-admin.html"
  } catch (error) {
    console.error("Erro ao fazer logout:", error)
    window.location.href = "login-admin.html"
  }
}
