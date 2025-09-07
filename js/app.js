document.addEventListener("DOMContentLoaded", () => {
  // Gerar favicon primeiro
  generateFavicon()

  // Elementos DOM
  const searchInput = document.getElementById("searchInput")
  const clearSearchBtn = document.getElementById("clearSearch")
  const gamesTab = document.getElementById("gamesTab")
  const longtermTab = document.getElementById("longtermTab")
  const gamesView = document.getElementById("gamesView")
  const longtermView = document.getElementById("longtermView")
  const matchesContainer = document.getElementById("matchesContainer")
  const noMatchesFound = document.getElementById("noMatchesFound")
  const searchQueryText = document.getElementById("searchQueryText")
  const clearSearchLink = document.getElementById("clearSearchBtn")
  const betAmountInput = document.getElementById("betAmount")
  const submitBetsBtn = document.getElementById("submitBets")
  const sumOddsDisplay = document.getElementById("sumOddsDisplay")
  const longtermBetsContainer = document.getElementById("longtermBetsContainer")
  const betCanvas = document.getElementById("betCanvas")
  const logo = document.getElementById("logo")
  const newBetBtn = document.getElementById("newBetBtn")
  const globalControls = document.getElementById("globalControls")

  // Elementos do modal
  const customModal = document.getElementById("customModal")
  const modalIcon = document.getElementById("modalIcon")
  const modalMessage = document.getElementById("modalMessage")
  const modalButtons = document.getElementById("modalButtons")

  // Estado da aplicação
  let selectedOdds = {}
  let searchQuery = ""
  let activeTab = "gamesView"
  let betSets = []
  let currentBetSetId = null

  // Dados dos jogos
  const matches = [
    {
      id: "match1",
      date: "10 de mai. 18:30",
      title: "Mirassol FC SP vs SC Corinthians SP",
      teams: [
        { name: "Mirassol", choice: "1", odds: 3.19 },
        { name: "Empate", choice: "X", odds: 3.24 },
        { name: "Corinthians", choice: "2", odds: 2.4 },
      ],
    },
    {
      id: "match2",
      date: "10 de mai. 18:30",
      title: "Palmeiras vs Flamengo",
      teams: [
        { name: "Palmeiras", choice: "1", odds: 3.19 },
        { name: "Empate", choice: "X", odds: 3.24 },
        { name: "Flamengo", choice: "2", odds: 2.4 },
      ],
    },
    {
      id: "match3",
      date: "10 de mai. 18:30",
      title: "São Paulo vs Santos",
      teams: [
        { name: "São Paulo", choice: "1", odds: 3.19 },
        { name: "Empate", choice: "X", odds: 3.24 },
        { name: "Santos", choice: "2", odds: 2.4 },
      ],
    },
    {
      id: "match4",
      date: "10 de mai. 18:30",
      title: "Coritiba vs Athletico-PR",
      teams: [
        { name: "Coritiba", choice: "1", odds: 3.19 },
        { name: "Empate", choice: "X", odds: 3.24 },
        { name: "Athletico-PR", choice: "2", odds: 2.4 },
      ],
    },
    {
      id: "match5",
      date: "10 de mai. 18:30",
      title: "Fluminense vs Botafogo",
      teams: [
        { name: "Fluminense", choice: "1", odds: 3.19 },
        { name: "Empate", choice: "X", odds: 3.24 },
        { name: "Botafogo", choice: "2", odds: 2.4 },
      ],
    },
    {
      id: "match6",
      date: "10 de mai. 18:30",
      title: "Atlético-MG vs Cruzeiro",
      teams: [
        { name: "Atlético-MG", choice: "1", odds: 3.19 },
        { name: "Empate", choice: "X", odds: 3.24 },
        { name: "Cruzeiro", choice: "2", odds: 2.4 },
      ],
    },
    {
      id: "match7",
      date: "11 de mai. 16:00",
      title: "Real Madrid vs Barcelona",
      teams: [
        { name: "Real Madrid", choice: "1", odds: 2.1 },
        { name: "Empate", choice: "X", odds: 3.5 },
        { name: "Barcelona", choice: "2", odds: 3.2 },
      ],
    },
    {
      id: "match8",
      date: "11 de mai. 16:00",
      title: "Manchester City vs Liverpool",
      teams: [
        { name: "Man City", choice: "1", odds: 1.9 },
        { name: "Empate", choice: "X", odds: 3.6 },
        { name: "Liverpool", choice: "2", odds: 3.8 },
      ],
    },
    {
      id: "match9",
      date: "11 de mai. 13:30",
      title: "Bayern Munich vs Borussia Dortmund",
      teams: [
        { name: "Bayern", choice: "1", odds: 1.75 },
        { name: "Empate", choice: "X", odds: 3.8 },
        { name: "Dortmund", choice: "2", odds: 4.2 },
      ],
    },
    {
      id: "match10",
      date: "12 de mai. 15:45",
      title: "PSG vs Olympique Marseille",
      teams: [
        { name: "PSG", choice: "1", odds: 1.65 },
        { name: "Empate", choice: "X", odds: 3.9 },
        { name: "Marseille", choice: "2", odds: 4.5 },
      ],
    },
    {
      id: "match11",
      date: "12 de mai. 10:00",
      title: "Juventus vs AC Milan",
      teams: [
        { name: "Juventus", choice: "1", odds: 2.3 },
        { name: "Empate", choice: "X", odds: 3.2 },
        { name: "AC Milan", choice: "2", odds: 2.9 },
      ],
    },
    {
      id: "match12",
      date: "12 de mai. 12:15",
      title: "Ajax vs PSV Eindhoven",
      teams: [
        { name: "Ajax", choice: "1", odds: 2.4 },
        { name: "Empate", choice: "X", odds: 3.3 },
        { name: "PSV", choice: "2", odds: 2.7 },
      ],
    },
  ]

  // Funções do Modal Customizado
  function showAlert(message) {
    modalIcon.textContent = "!"
    modalIcon.className = "modal-icon alert"
    modalMessage.textContent = message
    modalButtons.innerHTML = '<button class="modal-btn modal-btn-primary" onclick="hideModal()">OK</button>'
    customModal.classList.remove("hidden")
  }

  function showConfirm(message, onConfirm) {
    modalIcon.textContent = "?"
    modalIcon.className = "modal-icon confirm"
    modalMessage.textContent = message
    modalButtons.innerHTML = `
      <button class="modal-btn modal-btn-secondary" onclick="hideModal()">Cancelar</button>
      <button class="modal-btn modal-btn-danger" onclick="confirmAction()">Confirmar</button>
    `
    customModal.classList.remove("hidden")

    // Armazenar a função de confirmação
    window.currentConfirmAction = onConfirm
  }

  function hideModal() {
    customModal.classList.add("hidden")
    window.currentConfirmAction = null
  }

  function confirmAction() {
    if (window.currentConfirmAction) {
      window.currentConfirmAction()
    }
    hideModal()
  }

  // Tornar as funções globais para uso nos botões
  window.hideModal = hideModal
  window.confirmAction = confirmAction

  // Fechar modal ao clicar no overlay
  customModal.addEventListener("click", (e) => {
    if (e.target === customModal) {
      hideModal()
    }
  })

  // Função para gerar favicon
  function generateFavicon() {
    const canvas = document.getElementById("faviconCanvas")
    const ctx = canvas.getContext("2d")

    // Função para gerar favicon de um tamanho específico
    function createFavicon(size) {
      canvas.width = size
      canvas.height = size

      // Fundo laranja
      ctx.fillStyle = "#f97316"
      ctx.fillRect(0, 0, size, size)

      // Bola de futebol branca
      const ballSize = size * 0.6
      const centerX = size / 2
      const centerY = size / 2

      ctx.fillStyle = "white"
      ctx.beginPath()
      ctx.arc(centerX, centerY, ballSize / 2, 0, 2 * Math.PI)
      ctx.fill()

      // Desenhar padrão da bola de futebol
      ctx.strokeStyle = "#333"
      ctx.lineWidth = size * 0.02

      // Pentágono central
      const pentagonSize = ballSize * 0.2
      ctx.fillStyle = "#333"
      ctx.beginPath()
      for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2
        const x = centerX + Math.cos(angle) * pentagonSize
        const y = centerY + Math.sin(angle) * pentagonSize
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.fill()

      // Linhas do padrão da bola
      ctx.strokeStyle = "#333"
      ctx.lineWidth = size * 0.015
      ctx.beginPath()

      // Linhas saindo do pentágono
      for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2
        const startX = centerX + Math.cos(angle) * pentagonSize
        const startY = centerY + Math.sin(angle) * pentagonSize
        const endX = centerX + Math.cos(angle) * (ballSize / 2 - size * 0.05)
        const endY = centerY + Math.sin(angle) * (ballSize / 2 - size * 0.05)

        ctx.moveTo(startX, startY)
        ctx.lineTo(endX, endY)
      }
      ctx.stroke()

      return canvas.toDataURL("image/png")
    }

    // Gerar favicons de diferentes tamanhos
    const favicon16 = createFavicon(16)
    const favicon32 = createFavicon(32)
    const favicon180 = createFavicon(180)

    // Aplicar os favicons
    document.getElementById("favicon").href = favicon32
    document.getElementById("favicon-16").href = favicon16
    document.getElementById("favicon-32").href = favicon32
    document.getElementById("apple-touch-icon").href = favicon180
  }

  // Carregar apostas salvas ao iniciar
  function loadSavedBets() {
    const savedBetSets = localStorage.getItem("betSets")
    if (savedBetSets) {
      betSets = JSON.parse(savedBetSets)
    }
  }

  // Inicialização
  loadSavedBets()
  renderMatches()
  renderLongtermBets()

  // Event Listeners
  // Logo click para recarregar a página
  if (logo) {
    logo.addEventListener("click", () => {
      window.location.reload()
    })
  }

  // Navegação por abas
  if (gamesTab) {
    gamesTab.addEventListener("click", () => setActiveTab("gamesView"))
  }
  if (longtermTab) {
    longtermTab.addEventListener("click", () => setActiveTab("longtermView"))
  }

  // Pesquisa
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value
      toggleClearSearchButton()
      renderMatches()
    })
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchQuery = ""
      searchInput.value = ""
      toggleClearSearchButton()
      renderMatches()
    })
  }

  if (clearSearchLink) {
    clearSearchLink.addEventListener("click", () => {
      searchQuery = ""
      searchInput.value = ""
      toggleClearSearchButton()
      renderMatches()
    })
  }

  // Submeter apostas
  if (submitBetsBtn) {
    submitBetsBtn.addEventListener("click", submitBets)
  }

  // Nova aposta
  if (newBetBtn) {
    newBetBtn.addEventListener("click", () => {
      selectedOdds = {}
      betAmountInput.value = ""
      currentBetSetId = null
      setActiveTab("gamesView")
      renderMatches()
    })
  }

  // Atualizar soma das odds quando o valor da aposta mudar
  if (betAmountInput) {
    betAmountInput.addEventListener("input", updateSumOdds)
    betAmountInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        submitBets()
      }
    })
  }

  // Funções
  function setActiveTab(tabId) {
    activeTab = tabId

    // Atualizar classes das abas
    if (tabId === "gamesView") {
      gamesTab.classList.add("active")
      longtermTab.classList.remove("active")
      gamesView.classList.remove("hidden")
      longtermView.classList.add("hidden")
      globalControls.classList.remove("hidden")

      // Atualizar texto do botão de submissão
      submitBetsBtn.textContent = currentBetSetId ? "Atualizar Aposta" : "Criar Aposta"
    } else {
      gamesTab.classList.remove("active")
      longtermTab.classList.add("active")
      gamesView.classList.add("hidden")
      longtermView.classList.remove("hidden")
      globalControls.classList.add("hidden")
      renderLongtermBets()
    }
  }

  function toggleClearSearchButton() {
    if (searchQuery) {
      clearSearchBtn.classList.remove("hidden")
    } else {
      clearSearchBtn.classList.add("hidden")
    }
  }

  function renderMatches() {
    // Filtrar jogos com base na pesquisa
    const filteredMatches = matches.filter((match) => {
      const query = searchQuery.toLowerCase()
      return (
        match.title.toLowerCase().includes(query) || match.teams.some((team) => team.name.toLowerCase().includes(query))
      )
    })

    // Limpar container
    matchesContainer.innerHTML = ""

    // Mostrar mensagem se não houver resultados
    if (filteredMatches.length === 0) {
      noMatchesFound.classList.remove("hidden")
      searchQueryText.textContent = searchQuery
    } else {
      noMatchesFound.classList.add("hidden")

      // Renderizar cards de jogos
      filteredMatches.forEach((match) => {
        const matchCard = document.createElement("div")
        matchCard.className = "match-card"
        matchCard.setAttribute("data-match-id", match.id)

        let teamsHtml = ""
        match.teams.forEach((team) => {
          const isSelected = selectedOdds[match.id]?.choice === team.choice
          teamsHtml += `
            <div class="odd-column">
              <label class="team-name">${team.name}</label>
              <button class="odd-button ${isSelected ? "selected" : ""}" 
                      data-match-id="${match.id}" 
                      data-choice="${team.choice}" 
                      data-odds="${team.odds}">
                ${team.odds}
              </button>
            </div>
          `
        })

        matchCard.innerHTML = `
          <p class="match-date"><strong>${match.date}</strong></p>
          <h3 class="match-title">${match.title}</h3>
          <div class="odds-container">
            ${teamsHtml}
          </div>
        `

        matchesContainer.appendChild(matchCard)
      })

      // Adicionar event listeners aos botões de odds
      document.querySelectorAll(".odd-button").forEach((button) => {
        button.addEventListener("click", () => {
          const matchId = button.getAttribute("data-match-id")
          const choice = button.getAttribute("data-choice")
          const odds = Number.parseFloat(button.getAttribute("data-odds"))

          toggleOddSelection(matchId, choice, odds)
        })
      })
    }

    // Atualizar soma das odds
    updateSumOdds()
  }

  function toggleOddSelection(matchId, choice, odds) {
    // Se já estiver selecionado, desmarque
    if (selectedOdds[matchId]?.choice === choice) {
      delete selectedOdds[matchId]
    } else {
      // Caso contrário, selecione
      selectedOdds[matchId] = { choice, odds }
    }

    // Atualizar UI
    renderMatches()
  }

  function updateSumOdds() {
    let sum = 0
    for (const key in selectedOdds) {
      sum += selectedOdds[key].odds
    }

    const amount = Number.parseFloat(betAmountInput.value) || 0
    const potential = (sum * amount).toFixed(2)
    sumOddsDisplay.textContent = `Odds totais: ${sum.toFixed(2)} | Retorno potencial: R$ ${potential}`
  }

  function createNewBetSet() {
    const newBetSetId = `bet-set-${Date.now()}`
    currentBetSetId = newBetSetId
    return newBetSetId
  }

  function submitBets() {
    const amount = Number.parseFloat(betAmountInput.value)

    if (isNaN(amount) || amount <= 0) {
      showAlert("Digite um valor válido para a aposta.")
      return
    }

    if (amount > 100) {
      showAlert("O valor máximo permitido para aposta é R$100,00.")
      return
    }

    if (Object.keys(selectedOdds).length === 0) {
      showAlert("Selecione ao menos uma odd.")
      return
    }

    // Preparar apostas
    const newBets = []
    for (let i = 0; i < matches.length; i++) {
      const match = matches[i]
      const selected = selectedOdds[match.id]
      if (!selected) continue

      // Encontrar o time selecionado
      let selectedTeam = null
      for (let j = 0; j < match.teams.length; j++) {
        if (match.teams[j].choice === selected.choice) {
          selectedTeam = match.teams[j]
          break
        }
      }

      if (selectedTeam) {
        newBets.push({
          match: match.title,
          choice: selected.choice,
          odds: selected.odds,
          team: selectedTeam.name || "",
        })
      }
    }

    // Criar um novo conjunto de apostas ou atualizar o existente
    const betSetId = currentBetSetId || createNewBetSet()

    // Encontrar o índice do conjunto existente, se houver
    let existingSetIndex = -1
    for (let i = 0; i < betSets.length; i++) {
      if (betSets[i].id === betSetId) {
        existingSetIndex = i
        break
      }
    }

    if (existingSetIndex >= 0) {
      // Atualizar conjunto existente
      betSets[existingSetIndex] = {
        ...betSets[existingSetIndex],
        bets: newBets,
        amount: betAmountInput.value,
      }
    } else {
      // Criar novo conjunto
      betSets.push({
        id: betSetId,
        bets: newBets,
        amount: betAmountInput.value,
      })
    }

    // Salvar no localStorage
    localStorage.setItem("betSets", JSON.stringify(betSets))

    // Limpar seleções e valor
    selectedOdds = {}
    betAmountInput.value = ""
    currentBetSetId = null

    // Navegar para aba de apostas
    setActiveTab("longtermView")
  }

  function renderLongtermBets() {
    // Limpar container
    longtermBetsContainer.innerHTML = ""

    if (betSets.length === 0) {
      longtermBetsContainer.innerHTML = '<p class="no-bets-message">Nenhuma aposta de longo prazo.</p>'
      return
    }

    // Renderizar cada conjunto de apostas
    betSets.forEach((betSet) => {
      let totalOdds = 0
      for (let i = 0; i < betSet.bets.length; i++) {
        totalOdds += betSet.bets[i].odds
      }

      const amount = Number.parseFloat(betSet.amount || "0")
      const potential = (totalOdds * amount).toFixed(2)

      // Criar HTML para as apostas
      let betsHtml = ""
      betSet.bets.forEach((bet) => {
        betsHtml += `<p class="longterm-bet-item"><strong>${bet.match}</strong> — ${bet.team} (${bet.odds})</p>`
      })

      // Criar card de apostas
      const longtermCard = document.createElement("div")
      longtermCard.className = "longterm-card"
      longtermCard.innerHTML = `
        <h3>Conjunto de Apostas (${betSet.bets.length})</h3>
        ${betsHtml}
        <hr class="longterm-divider">
        <p><strong>Odds totais:</strong> ${totalOdds.toFixed(2)}</p>
        <p><strong>Valor Apostado:</strong> R$ ${amount.toFixed(2)}</p>
        <p><strong>Potencial Retorno:</strong> R$ ${potential}</p>
        <div class="longterm-actions">
          <button class="edit-btn" data-bet-set-id="${betSet.id}">
            Editar
          </button>
          <button class="delete-btn" data-bet-set-id="${betSet.id}">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
            Excluir
          </button>
          <button class="share-btn" data-bet-set-id="${betSet.id}">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Enviar no WhatsApp
          </button>
        </div>
      `

      longtermBetsContainer.appendChild(longtermCard)
    })

    // Adicionar botão para excluir todas as apostas se houver mais de uma
    if (betSets.length > 1) {
      const deleteAllBtn = document.createElement("button")
      deleteAllBtn.className = "delete-all-btn"
      deleteAllBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
        Excluir Todas as Apostas
      `
      longtermBetsContainer.appendChild(deleteAllBtn)

      // Adicionar event listener
      deleteAllBtn.addEventListener("click", deleteAllBets)
    }

    // Adicionar event listeners aos botões
    document.querySelectorAll(".edit-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const betSetId = button.getAttribute("data-bet-set-id")
        editBetSet(betSetId)
      })
    })

    document.querySelectorAll(".delete-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const betSetId = button.getAttribute("data-bet-set-id")
        deleteBetSet(betSetId)
      })
    })

    document.querySelectorAll(".share-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const betSetId = button.getAttribute("data-bet-set-id")
        shareOnWhatsApp(betSetId)
      })
    })
  }

  function editBetSet(betSetId) {
    let betSet = null
    for (let i = 0; i < betSets.length; i++) {
      if (betSets[i].id === betSetId) {
        betSet = betSets[i]
        break
      }
    }

    if (!betSet) return

    // Carregar as apostas do conjunto para edição
    selectedOdds = {}

    betSet.bets.forEach((bet) => {
      // Encontrar o ID do jogo correspondente
      let matchId = null
      for (let i = 0; i < matches.length; i++) {
        if (matches[i].title === bet.match) {
          matchId = matches[i].id
          break
        }
      }

      if (matchId) {
        selectedOdds[matchId] = {
          choice: bet.choice,
          odds: bet.odds,
        }
      }
    })

    betAmountInput.value = betSet.amount
    currentBetSetId = betSetId

    // Atualizar texto do botão de submissão
    submitBetsBtn.textContent = "Atualizar Aposta"

    // Navegar para a aba de jogos
    setActiveTab("gamesView")
  }

  function deleteBetSet(betSetId) {
    // Filtrar o conjunto de apostas a ser excluído
    betSets = betSets.filter((set) => set.id !== betSetId)

    // Salvar no localStorage
    localStorage.setItem("betSets", JSON.stringify(betSets))

    // Renderizar novamente
    renderLongtermBets()
  }

  function deleteAllBets() {
    showConfirm("Tem certeza que deseja excluir todas as apostas?", () => {
      // Limpar apostas
      betSets = []
      localStorage.removeItem("betSets")

      // Limpar seleções e valor
      selectedOdds = {}
      betAmountInput.value = ""
      currentBetSetId = null

      // Renderizar novamente
      renderLongtermBets()
    })
  }

  // Gerar imagem para um conjunto de apostas específico - VERSÃO MELHORADA PARA ANDROID
  function generateBetImage(betSetId) {
    let betSet = null
    for (let i = 0; i < betSets.length; i++) {
      if (betSets[i].id === betSetId) {
        betSet = betSets[i]
        break
      }
    }

    if (!betSet) return null

    const canvas = betCanvas
    const ctx = canvas.getContext("2d")

    // AUMENTADO: Configurar tamanho do canvas - MUITO MAIOR para melhor qualidade
    canvas.width = 1500 // Aumentado para 1500px
    canvas.height = 1000 + betSet.bets.length * 150 // Aumentado para melhor visualização

    // Desenhar fundo - Usando #121212 (fundo escuro)
    ctx.fillStyle = "#121212"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Desenhar borda laranja - mais espessa
    ctx.strokeStyle = "#f97316"
    ctx.lineWidth = 12 // Aumentado para 12px
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80)

    // Título principal - fonte muito maior
    ctx.font = "bold 60px Arial" // Aumentado para 60px
    ctx.textAlign = "center"
    ctx.fillStyle = "#f97316"
    ctx.fillText("Sua aposta está pronta para compartilhar!", canvas.width / 2, 120)

    // Título - "Varzea" em branco e "Bet" em laranja - muito maior
    ctx.font = "bold 100px Arial" // Aumentado para 100px
    ctx.textAlign = "center"
    ctx.fillStyle = "white"
    ctx.fillText("Varzea", canvas.width / 2 - 100, 240)
    ctx.fillStyle = "#f97316"
    ctx.fillText("Bet", canvas.width / 2 + 150, 240)

    // Desenhar apostas - fontes maiores
    ctx.font = "48px Arial" // Aumentado para 48px
    ctx.textAlign = "left"
    ctx.fillStyle = "white"

    const startY = 350 // Ajustado para 350
    for (let i = 0; i < betSet.bets.length; i++) {
      const bet = betSet.bets[i]
      const y = startY + i * 150 // Aumentado o espaçamento para 150
      ctx.fillText(`Partida: ${bet.match}`, 80, y)
      ctx.fillText(`Escolha: ${bet.team} (${bet.odds})`, 80, y + 70) // Aumentado para 70
    }

    // Desenhar linha divisória - mais espessa
    ctx.strokeStyle = "white"
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(80, startY + betSet.bets.length * 150 + 50)
    ctx.lineTo(canvas.width - 80, startY + betSet.bets.length * 150 + 50)
    ctx.stroke()

    // Desenhar resumo - fontes maiores
    const amount = Number.parseFloat(betSet.amount || "0")
    let totalOdds = 0
    for (let i = 0; i < betSet.bets.length; i++) {
      totalOdds += betSet.bets[i].odds
    }
    const potential = (totalOdds * amount).toFixed(2)

    const summaryY = startY + betSet.bets.length * 150 + 150
    ctx.font = "bold 56px Arial" // Aumentado para 56px
    ctx.fillStyle = "white"
    ctx.fillText(`Odds totais: ${totalOdds.toFixed(2)}`, 80, summaryY)
    ctx.fillText(`Valor Apostado: R$ ${amount.toFixed(2)}`, 80, summaryY + 80)
    ctx.fillText(`Potencial Retorno: R$ ${potential}`, 80, summaryY + 160)

    // Adicionar marca d'água - fonte maior
    ctx.font = "36px Arial" // Aumentado para 36px
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)"
    ctx.textAlign = "center"
    ctx.fillText("Gerado por VarzeaBet - " + new Date().toLocaleDateString(), canvas.width / 2, canvas.height - 80)

    return canvas.toDataURL("image/png")
  }

  // Modificar a função shareOnWhatsApp para melhorar a visualização no Android
  function shareOnWhatsApp(betSetId) {
    const imageUrl = generateBetImage(betSetId)
    if (!imageUrl) {
      showAlert("Erro ao gerar imagem das apostas.")
      return
    }

    // Abrir nova janela com a imagem e instruções
    const newWindow = window.open("", "_blank")
    if (!newWindow) {
      showAlert("Seu navegador bloqueou a abertura de uma nova janela. Por favor, permita popups para este site.")
      return
    }

    newWindow.document.write(`
    <html>
      <head>
        <title>VarzeaBet - Compartilhar Aposta</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=yes">
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23f97316'/%3E%3Ccircle cx='16' cy='16' r='10' fill='white'/%3E%3C/svg%3E" />
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            background-color: #121212;
            color: white;
            font-family: Arial, sans-serif;
            padding: 10px;
            text-align: center;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
          }
          
          .container {
            width: 100%;
            max-width: 500px;
            margin: 0 auto;
            flex: 1;
            display: flex;
            flex-direction: column;
          }
          
          .header {
            margin-bottom: 15px;
          }
          
          .logo {
            font-size: 32px;
            font-weight: bold;
            margin-bottom: 10px;
          }
          
          .logo .white { color: white; }
          .logo .orange { color: #f97316; }
          
          .title {
            background: linear-gradient(135deg, #f97316, #ea580c);
            color: white;
            padding: 15px 20px;
            font-size: 18px;
            font-weight: bold;
            border-radius: 10px;
            margin-bottom: 15px;
          }
          
          .image-section {
            background: #1c1c1c;
            border: 2px solid #f97316;
            border-radius: 15px;
            padding: 15px;
            margin-bottom: 20px;
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }
          
          .bet-image {
            width: 100%;
            max-width: 400px;
            height: auto;
            border-radius: 10px;
            margin-bottom: 15px;
          }
          
          .image-tip {
            background: #2a2a2a;
            border: 1px solid #444;
            border-radius: 8px;
            padding: 10px;
            font-size: 14px;
            color: #f97316;
            font-weight: bold;
          }
          
          .instructions {
            background: #1c1c1c;
            border: 2px solid #333;
            border-radius: 15px;
            padding: 20px;
            margin-bottom: 20px;
          }
          
          .instructions h3 {
            color: #f97316;
            font-size: 20px;
            margin-bottom: 15px;
            text-align: center;
          }
          
          .step {
            background: #2a2a2a;
            border: 1px solid #444;
            border-radius: 10px;
            padding: 15px;
            margin-bottom: 12px;
            display: flex;
            align-items: flex-start;
            gap: 15px;
            text-align: left;
          }
          
          .step-number {
            background: #f97316;
            color: #121212;
            width: 35px;
            height: 35px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 16px;
            flex-shrink: 0;
          }
          
          .step-text {
            flex: 1;
            line-height: 1.5;
            font-size: 16px;
          }
          
          .step-text strong {
            color: #f97316;
          }
          
          .buttons-section {
            margin-top: auto;
            padding-top: 20px;
          }
          
          .buttons-container {
            display: flex;
            flex-direction: column;
            gap: 15px;
            width: 100%;
          }
          
          .back-btn {
            background: linear-gradient(135deg, #2a2a2a, #3a3a3a);
            color: white;
            border: 2px solid #444;
            border-radius: 12px;
            padding: 15px 25px;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            text-decoration: none;
            transition: all 0.3s ease;
            width: 100%;
          }
          
          .back-btn:hover {
            background: linear-gradient(135deg, #3a3a3a, #4a4a4a);
            border-color: #f97316;
            transform: translateY(-2px);
          }
          
          .whatsapp-btn {
            background: linear-gradient(135deg, #25D366, #128C7E);
            color: white;
            border: none;
            border-radius: 12px;
            padding: 18px 25px;
            font-size: 18px;
            font-weight: bold;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            text-decoration: none;
            transition: all 0.3s ease;
            width: 100%;
          }
          
          .whatsapp-btn:hover {
            background: linear-gradient(135deg, #128C7E, #0d7377);
            transform: translateY(-2px);
          }

          @media (max-width: 480px) {
            body {
              padding: 8px;
            }
            
            .logo {
              font-size: 28px;
            }
            
            .title {
              font-size: 16px;
              padding: 12px 15px;
            }
            
            .step {
              padding: 12px;
            }
            
            .step-text {
              font-size: 15px;
            }
            
            .back-btn {
              font-size: 15px;
              padding: 12px 20px;
            }
            
            .whatsapp-btn {
              font-size: 16px;
              padding: 15px 20px;
            }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="logo">
              <span class="white">Varzea⚽</span><span class="orange">Bet</span>
            </div>
            
            <div class="title">
              🎉 Sua aposta está pronta para compartilhar!
            </div>
          </div>
          
          <div class="image-section">
            <img src="${imageUrl}" alt="Aposta VarzeaBet" class="bet-image" id="betImage" />
            <div class="image-tip">
              👆 Toque e segure na imagem para salvar
            </div>
          </div>
          
          <div class="instructions">
            <h3>📱 Como compartilhar no WhatsApp:</h3>
            
            <div class="step">
              <div class="step-number">1</div>
              <div class="step-text">
                <strong>Salve a imagem:</strong><br>
                Toque e segure na imagem acima até aparecer o menu, depois selecione "Salvar imagem" ou "Baixar"
              </div>
            </div>
            
            <div class="step">
              <div class="step-number">2</div>
              <div class="step-text">
                <strong>Abra o WhatsApp:</strong><br>
                Clique no botão verde abaixo ou abra o WhatsApp manualmente no seu celular
              </div>
            </div>
            
            <div class="step">
              <div class="step-number">3</div>
              <div class="step-text">
                <strong>Envie a imagem:</strong><br>
                Na conversa, toque no ícone de anexo (📎 ou +) e selecione "Galeria" ou "Fotos", depois escolha a imagem salva
              </div>
            </div>
          </div>
          
          <div class="buttons-section">
            <div class="buttons-container">
              <button class="back-btn" onclick="window.close(); if(window.opener) { window.opener.focus(); }">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m12 19-7-7 7-7"/>
                  <path d="M19 12H5"/>
                </svg>
                ⬅️ Voltar ao Menu Principal
              </button>
              
              <a href="whatsapp://send" class="whatsapp-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                📱 Abrir WhatsApp
              </a>
            </div>
          </div>
        </div>
        
        <script>
          // Adicionar vibração ao tocar e segurar na imagem
          let touchTimer;
          const img = document.getElementById('betImage');
          
          img.addEventListener('touchstart', function(e) {
            touchTimer = setTimeout(function() {
              if (navigator.vibrate) {
                navigator.vibrate(100);
              }
            }, 500);
          });
          
          img.addEventListener('touchend', function(e) {
            clearTimeout(touchTimer);
          });
          
          img.addEventListener('touchmove', function(e) {
            clearTimeout(touchTimer);
          });
          
          // Melhorar o comportamento do botão voltar
          document.querySelector('.back-btn').addEventListener('click', function() {
            // Tentar fechar a janela
            if (window.close) {
              window.close();
            }
            
            // Se não conseguir fechar, tentar voltar na história
            if (window.history && window.history.length > 1) {
              window.history.back();
            }
            
            // Como último recurso, redirecionar para a página principal
            setTimeout(function() {
              if (window.opener) {
                window.opener.focus();
                window.close();
              } else {
                window.location.href = '/';
              }
            }, 100);
          });
        </script>
      </body>
    </html>
  `)
    newWindow.document.close()
  }
})
