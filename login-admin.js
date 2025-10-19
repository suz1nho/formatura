document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm")
  const senhaInput = document.getElementById("senha")
  const errorMessage = document.getElementById("errorMessage")
  const submitBtn = document.getElementById("submitBtn")

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const senha = senhaInput.value
    errorMessage.style.display = "none"

    // Desabilitar botão durante o login
    submitBtn.disabled = true
    submitBtn.innerHTML = `
            <svg class="icon-small spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
            Verificando...
        `

    try {
      const response = await fetch("verificar-login.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ senha }),
      })

      const data = await response.json()

      if (data.success) {
        // Login bem-sucedido, redirecionar para admin
        window.location.href = "admin.html"
      } else {
        // Senha incorreta
        errorMessage.textContent = data.message || "Senha incorreta. Tente novamente."
        errorMessage.style.display = "block"
        senhaInput.value = ""
        senhaInput.focus()
      }
    } catch (error) {
      console.error("Erro ao fazer login:", error)
      errorMessage.textContent = "Erro ao conectar com o servidor. Verifique sua conexão."
      errorMessage.style.display = "block"
    } finally {
      // Reabilitar botão
      submitBtn.disabled = false
      submitBtn.innerHTML = `
                <svg class="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                    <polyline points="10 17 15 12 10 7"/>
                    <line x1="15" y1="12" x2="3" y2="12"/>
                </svg>
                Entrar
            `
    }
  })
})
