"use client"
import { useState, useEffect, useRef } from "react"
import { Plus, Trash2 } from "lucide-react"
import FaviconGenerator from "@/components/favicon-generator"
import Header from "@/components/layout/Header"
import Navigation from "@/components/layout/Navigation"
import MatchCard from "@/components/betting/MatchCard"
import BetSetCard from "@/components/betting/BetSetCard"
import BettingControls from "@/components/betting/BettingControls"
import CustomModal from "@/components/modals/CustomModal"
import WelcomeModal from "@/components/modals/WelcomeModal"
import { useBetting } from "@/hooks/useBetting"
import { matches } from "@/constants/matches"
import type { BetSet } from "@/types/betting"

export default function VarzeaBet() {
  const [activeTab, setActiveTab] = useState("gamesView")
  const [searchQuery, setSearchQuery] = useState("")
  const [showWelcomeModal, setShowWelcomeModal] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const {
    selectedOdds,
    setSelectedOdds,
    betAmount,
    setBetAmount,
    betSets,
    setBetSets,
    currentBetSetId,
    setCurrentBetSetId,
    showModal,
    setShowModal,
    sumOdds,
  } = useBetting()

  useEffect(() => {
    const hasVisited = localStorage.getItem("hasVisitedVarzeaBet")
    if (!hasVisited) {
      setShowWelcomeModal(true)
    }
  }, [])

  const handleWelcomeClose = () => {
    localStorage.setItem("hasVisitedVarzeaBet", "true")
    setShowWelcomeModal(false)
  }

  const selectOdd = (matchId: string, choice: string, odds: number) => {
    setSelectedOdds((prev) => {
      const newOdds = { ...prev }
      if (prev[matchId]?.choice === choice) {
        delete newOdds[matchId]
      } else {
        newOdds[matchId] = { choice, odds }
      }
      return newOdds
    })
  }

  const createNewBetSet = () => {
    const newBetSetId = `bet-set-${Date.now()}`
    setCurrentBetSetId(newBetSetId)
    return newBetSetId
  }

  const submitBets = () => {
    const amount = Number.parseFloat(betAmount)

    if (isNaN(amount) || amount <= 0) {
      setShowModal({
        type: "alert",
        message: "Digite um valor válido para a aposta.",
      })
      return
    }

    if (amount > 100) {
      setShowModal({
        type: "alert",
        message: "O valor máximo permitido para aposta é R$100,00.",
      })
      return
    }

    if (Object.keys(selectedOdds).length === 0) {
      setShowModal({
        type: "alert",
        message: "Selecione ao menos uma odd.",
      })
      return
    }

    const newBets = matches
      .map((match) => {
        const selected = selectedOdds[match.id]
        if (!selected) return null

        const selectedTeam = match.teams.find((team) => team.choice === selected.choice)
        return {
          match: match.title,
          choice: selected.choice,
          odds: selected.odds,
          team: selectedTeam?.name || "",
        }
      })
      .filter((bet) => bet) as BetSet["bets"]

    const betSetId = currentBetSetId || createNewBetSet()

    setBetSets((prevSets) => {
      const newSets = [...prevSets]
      const existingSetIndex = newSets.findIndex((set) => set.id === betSetId)

      if (existingSetIndex >= 0) {
        newSets[existingSetIndex] = {
          ...newSets[existingSetIndex],
          bets: newBets,
          amount: betAmount,
        }
      } else {
        newSets.push({
          id: betSetId,
          bets: newBets,
          amount: betAmount,
        })
      }

      localStorage.setItem("betSets", JSON.stringify(newSets))
      return newSets
    })

    setSelectedOdds({})
    setBetAmount("")
    setCurrentBetSetId(null)
    setActiveTab("longtermView")
  }

  // Excluir um conjunto de apostas específico
  const deleteBetSet = (betSetId: string) => {
    setBetSets((prevSets) => {
      const newSets = prevSets.filter((set) => set.id !== betSetId)
      localStorage.setItem("betSets", JSON.stringify(newSets))
      return newSets
    })
  }

  // Excluir todas as apostas
  const deleteAllBets = () => {
    setShowModal({
      type: "confirm",
      message: "Tem certeza que deseja excluir todas as apostas?",
      onConfirm: () => {
        // Limpar apostas
        setBetSets([])
        localStorage.removeItem("betSets")

        // Limpar seleções e valor
        setSelectedOdds({})
        setBetAmount("")
        setCurrentBetSetId(null)

        // Renderizar novamente
        setShowModal({ type: null, message: "", onConfirm: undefined })
      },
    })
  }

  // Editar um conjunto de apostas
  const editBetSet = (betSetId: string) => {
    const betSet = betSets.find((set) => set.id === betSetId)
    if (!betSet) return

    // Carregar as apostas do conjunto para edição
    const newSelectedOdds: Record<string, { choice: string; odds: number }> = {}

    betSet.bets.forEach((bet) => {
      // Encontrar o ID do jogo correspondente
      const matchId = matches.find((match) => match.title === bet.match)?.id
      if (matchId) {
        newSelectedOdds[matchId] = {
          choice: bet.choice,
          odds: bet.odds,
        }
      }
    })

    setSelectedOdds(newSelectedOdds)
    setBetAmount(betSet.amount)
    setCurrentBetSetId(betSetId)
    setActiveTab("gamesView")
  }

  const generateBetImage = (betSetId: string) => {
    const betSet = betSets.find((set) => set.id === betSetId)
    if (!betSet) return null

    const canvas = canvasRef.current
    if (!canvas) return null

    const ctx = canvas.getContext("2d")
    if (!ctx) return null

    canvas.width = 600
    canvas.height = 400 + betSet.bets.length * 60

    ctx.fillStyle = "#121212"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.strokeStyle = "#f97316"
    ctx.lineWidth = 4
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40)

    ctx.font = "bold 24px Arial"
    ctx.textAlign = "center"
    ctx.fillStyle = "#f97316"
    ctx.fillText("Sua aposta está pronta para compartilhar!", canvas.width / 2, 50)

    ctx.font = "bold 40px Arial"
    ctx.textAlign = "center"
    ctx.fillStyle = "white"
    ctx.fillText("Varzea", canvas.width / 2 - 40, 100)
    ctx.fillStyle = "#f97316"
    ctx.fillText("Bet", canvas.width / 2 + 60, 100)

    ctx.font = "18px Arial"
    ctx.textAlign = "left"
    ctx.fillStyle = "white"

    const startY = 150
    betSet.bets.forEach((bet, index) => {
      const y = startY + index * 60
      ctx.fillText(`Partida: ${bet.match}`, 40, y)
      ctx.fillText(`Escolha: ${bet.team} (${bet.odds})`, 40, y + 30)
    })

    ctx.strokeStyle = "white"
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(40, startY + betSet.bets.length * 60 + 20)
    ctx.lineTo(canvas.width - 40, startY + betSet.bets.length * 60 + 20)
    ctx.stroke()

    const amount = Number.parseFloat(betSet.amount || "0")
    const totalOdds = betSet.bets.reduce((acc, bet) => acc + bet.odds, 0)
    const potential = (totalOdds * amount).toFixed(2)

    const summaryY = startY + betSet.bets.length * 60 + 60
    ctx.font = "bold 20px Arial"
    ctx.fillStyle = "white"
    ctx.fillText(`Odds totais: ${totalOdds.toFixed(2)}`, 40, summaryY)
    ctx.fillText(`Valor Apostado: R$ ${amount.toFixed(2)}`, 40, summaryY + 30)
    ctx.fillText(`Potencial Retorno: R$ ${potential}`, 40, summaryY + 60)

    ctx.font = "16px Arial"
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)"
    ctx.textAlign = "center"
    ctx.fillText("Gerado por VarzeaBet - " + new Date().toLocaleDateString(), canvas.width / 2, canvas.height - 40)

    return canvas.toDataURL("image/png")
  }

  // Compartilhar um conjunto de apostas específico no WhatsApp
  const shareOnWhatsApp = (betSetId: string) => {
    const imageUrl = generateBetImage(betSetId)
    if (!imageUrl) {
      setShowModal({
        type: "alert",
        message: "Erro ao gerar imagem das apostas.",
      })
      return
    }

    // Open a new window with the image and instructions
    const newWindow = window.open("", "_blank")
    if (!newWindow) {
      setShowModal({
        type: "alert",
        message: "Seu navegador bloqueou a abertura de uma nova janela. Por favor, permita popups para este site.",
      })
      return
    }

    newWindow.document.write(`
<html>
  <head>
    <title>VarzeaBet - Compartilhar Aposta</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=3.0, user-scalable=yes">
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%23f97316'/><circle cx='16' cy='16' r='10' fill='white'/><polygon points='16,8 19,13 16,16 13,13' fill='%23333'/></svg>" />
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      
      body {
        margin: 0;
        padding: 20px;
        background-color: #121212;
        color: white;
        font-family: Arial, sans-serif;
        text-align: center;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
      
      .container {
        max-width: 600px;
        margin: 0 auto;
        width: 100%;
      }
      
      .logo {
        margin-bottom: 20px;
        font-size: 2rem;
        font-weight: bold;
      }
      
      .logo .white {
        color: white;
      }
      
      .logo .orange {
        color: #f97316;
      }
      
      .main-title {
        background: linear-gradient(135deg, #f97316, #ea580c);
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        font-size: 1.25rem;
        font-weight: bold;
        margin-bottom: 24px;
        box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
        border: 2px solid #f97316;
      }
      
      .bet-image {
        width: 100%;
        max-width: 500px;
        height: auto;
        border: 3px solid #f97316;
        border-radius: 12px;
        margin: 0 auto 24px auto;
        display: block;
        object-fit: contain;
        box-shadow: 0 8px 24px rgba(249, 115, 22, 0.2);
      }
      
      .instructions-card {
        background: #1c1c1c;
        border: 2px solid #333;
        border-radius: 12px;
        padding: 20px;
        margin: 20px 0;
        text-align: left;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      }
      
      .instructions-title {
        color: #f97316;
        font-size: 1.1rem;
        font-weight: bold;
        margin-bottom: 16px;
        text-align: center;
        padding-bottom: 12px;
        border-bottom: 2px solid #333;
      }
      
      .instructions-list {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      
      .instruction-item {
        background: #2a2a2a;
        border: 1px solid #444;
        border-radius: 8px;
        padding: 12px 16px;
        margin-bottom: 12px;
        display: flex;
        align-items: flex-start;
        gap: 12px;
        transition: all 0.3s ease;
      }
      
      .instruction-item:hover {
        background: #333;
        border-color: #f97316;
        transform: translateY(-2px);
      }
      
      .instruction-number {
        background: #f97316;
        color: #121212;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 0.9rem;
        flex-shrink: 0;
        margin-top: 2px;
      }
      
      .instruction-text {
        flex: 1;
        line-height: 1.5;
      }
      
      .instruction-text strong {
        color: #f97316;
        font-weight: bold;
      }

      .buttons-container {
        display: flex;
        gap: 12px;
        justify-content: center;
        align-items: center;
        margin-top: 20px;
        flex-wrap: wrap;
      }
      
      .whatsapp-button {
        background: linear-gradient(135deg, #25D366, #128C7E);
        color: white;
        border: none;
        border-radius: 12px;
        padding: 16px 24px;
        font-size: 1.1rem;
        font-weight: bold;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 12px;
        text-decoration: none;
        box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
        border: 2px solid #25D366;
        transition: all 0.3s ease;
        flex: 1;
        min-width: 180px;
        justify-content: center;
      }

      .whatsapp-button:hover {
        background: linear-gradient(135deg, #128C7E, #0d7377);
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(37, 211, 102, 0.4);
      }
      
      .whatsapp-button:active {
        transform: translateY(0);
      }

      .back-button {
        background: linear-gradient(135deg, #6b7280, #4b5563);
        color: white;
        border: none;
        border-radius: 12px;
        padding: 16px 24px;
        font-size: 1.1rem;
        font-weight: bold;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 12px;
        text-decoration: none;
        box-shadow: 0 4px 12px rgba(107, 114, 128, 0.3);
        border: 2px solid #6b7280;
        transition: all 0.3s ease;
        flex: 1;
        min-width: 180px;
        justify-content: center;
      }

      .back-button:hover {
        background: linear-gradient(135deg, #4b5563, #374151);
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(107, 114, 128, 0.4);
      }
      
      .back-button:active {
        transform: translateY(0);
      }

      @media screen and (max-width: 768px) {
        body {
          padding: 15px;
        }
        
        .container {
          max-width: 100%;
        }
        
        .bet-image {
          max-width: 100%;
        }
        
        .main-title {
          font-size: 1.1rem;
          padding: 14px 20px;
        }
        
        .instructions-card {
          padding: 16px;
          margin: 16px 0;
        }
        
        .instructions-title {
          font-size: 1rem;
        }
        
        .instruction-item {
          padding: 10px 14px;
        }
        
        .buttons-container {
          flex-direction: column;
          gap: 12px;
        }
        
        .whatsapp-button,
        .back-button {
          width: 100%;
          max-width: 320px;
          padding: 18px 24px;
          font-size: 1rem;
          min-width: auto;
        }
      }
      
      @media screen and (max-width: 480px) {
        body {
          padding: 10px;
        }
        
        .bet-image {
          border-radius: 8px;
          border-width: 2px;
        }
        
        .instructions-card {
          padding: 14px;
          margin: 14px 0;
          border-radius: 8px;
        }
        
        .instruction-item {
          padding: 8px 12px;
          border-radius: 6px;
        }
        
        .instruction-number {
          width: 20px;
          height: 20px;
          font-size: 0.8rem;
        }
        
        .main-title {
          font-size: 1rem;
          padding: 12px 16px;
          border-radius: 8px;
        }
        
        .whatsapp-button,
        .back-button {
          border-radius: 8px;
          padding: 16px 20px;
        }
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="logo">
        <span class="white">Varzea⚽</span><span class="orange">Bet</span>
      </div>
      
      <div class="main-title">
        Sua aposta está pronta para compartilhar!
      </div>
      
      <img src="${imageUrl}" alt="Aposta VarzeaBet" class="bet-image" id="betImage" />
      
      <div class="instructions-card">
        <h3 class="instructions-title">Como compartilhar no WhatsApp:</h3>
        <div class="instructions-list">
          <div class="instruction-item">
            <div class="instruction-number">1</div>
            <div class="instruction-text">
              <strong>Salve a imagem:</strong> Toque e segure na imagem acima e selecione "Salvar imagem"
            </div>
          </div>
          <div class="instruction-item">
            <div class="instruction-number">2</div>
            <div class="instruction-text">
              <strong>Abra o WhatsApp:</strong> Clique no botão verde abaixo ou abra o WhatsApp manualmente
            </div>
          </div>
          <div class="instruction-item">
            <div class="instruction-number">3</div>
            <div class="instruction-text">
              <strong>Envie a imagem:</strong> Na conversa, toque no ícone de anexo (📎) e selecione a imagem salva
            </div>
          </div>
        </div>
      </div>
      
      <div class="buttons-container">
        <button class="back-button" onclick="window.close()">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          Voltar ao Menu
        </button>
        
        <a href="whatsapp://send?phone=5511983281274" class="whatsapp-button">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#ffffff">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Abrir WhatsApp
        </a>
      </div>
    </div>
    
    <script>
      // Garantir que a imagem seja carregada corretamente
      document.getElementById('betImage').onload = function() {
        console.log('Imagem carregada com sucesso');
      };
      
      // Adicionar funcionalidade de toque longo para salvar imagem no mobile
      let touchTimer;
      const image = document.getElementById('betImage');
      
      image.addEventListener('touchstart', function(e) {
        touchTimer = setTimeout(function() {
          // Vibrar se disponível (Android)
          if (navigator.vibrate) {
            navigator.vibrate(50);
          }
        }, 500);
      });
      
      image.addEventListener('touchend', function(e) {
        clearTimeout(touchTimer);
      });
      
      image.addEventListener('touchmove', function(e) {
        clearTimeout(touchTimer);
      });
    </script>
  </body>
</html>
`)
  }

  // Dados dos jogos - Agora com 12 jogos
  const matchesData = [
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

  const filteredMatches = matchesData.filter((match) => {
    const query = searchQuery.toLowerCase()
    return (
      match.title.toLowerCase().includes(query) || match.teams.some((team) => team.name.toLowerCase().includes(query))
    )
  })

  return (
    <div className="flex flex-col min-h-screen bg-[#121212] text-white">
      <FaviconGenerator />

      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 pb-32 sm:pb-36 md:pb-40 overflow-y-auto">
        {/* VIEW: JOGOS */}
        {activeTab === "gamesView" && (
          <section className="container mx-auto px-3 sm:px-4 py-4">
            <div className="w-full">
              <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-3 sm:gap-4 pb-8">
                {filteredMatches.length > 0 ? (
                  filteredMatches.map((match) => (
                    <div key={match.id} className="w-full min-w-0">
                      <MatchCard match={match} selectedOdds={selectedOdds} onSelectOdd={selectOdd} />
                    </div>
                  ))
                ) : (
                  <div className="text-center p-8 text-gray-400 col-span-full">
                    <p className="text-lg mb-2">Nenhum jogo encontrado para "{searchQuery}"</p>
                    <button className="text-orange-500 hover:underline font-medium" onClick={() => setSearchQuery("")}>
                      Limpar pesquisa
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* VIEW: APOSTAS DE LONGO PRAZO */}
        {activeTab === "longtermView" && (
          <section className="container mx-auto px-3 sm:px-4 py-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
              <h1 className="text-xl sm:text-2xl font-bold">Apostas a Longo Prazo</h1>
              <button
                className="flex items-center gap-2 bg-gradient-to-br from-orange-500 to-orange-600 text-white py-2 px-4 rounded-lg font-medium shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300"
                onClick={() => {
                  setSelectedOdds({})
                  setBetAmount("")
                  setCurrentBetSetId(null)
                  setActiveTab("gamesView")
                }}
              >
                <Plus className="w-4 h-4" /> Nova Aposta
              </button>
            </div>

            {betSets.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">⚽</div>
                <p className="text-gray-400 text-lg mb-4">Nenhuma aposta de longo prazo ainda.</p>
                <button
                  className="bg-gradient-to-br from-orange-500 to-orange-600 text-white py-3 px-6 rounded-lg font-medium shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300"
                  onClick={() => setActiveTab("gamesView")}
                >
                  Fazer Primeira Aposta
                </button>
              </div>
            ) : (
              <div className="space-y-4 sm:space-y-6">
                {betSets.map((betSet, index) => (
                  <BetSetCard
                    key={betSet.id}
                    betSet={betSet}
                    index={index}
                    onEdit={(id) => {
                      const betSet = betSets.find((set) => set.id === id)
                      if (!betSet) return

                      const newSelectedOdds: Record<string, { choice: string; odds: number }> = {}
                      betSet.bets.forEach((bet) => {
                        const matchId = matchesData.find((match) => match.title === bet.match)?.id
                        if (matchId) {
                          newSelectedOdds[matchId] = {
                            choice: bet.choice,
                            odds: bet.odds,
                          }
                        }
                      })

                      setSelectedOdds(newSelectedOdds)
                      setBetAmount(betSet.amount)
                      setCurrentBetSetId(id)
                      setActiveTab("gamesView")
                    }}
                    onDelete={(id) => {
                      setBetSets((prevSets) => {
                        const newSets = prevSets.filter((set) => set.id !== id)
                        localStorage.setItem("betSets", JSON.stringify(newSets))
                        return newSets
                      })
                    }}
                    onShare={(id) => {
                      const imageUrl = generateBetImage(id)
                      if (!imageUrl) {
                        setShowModal({
                          type: "alert",
                          message: "Erro ao gerar imagem das apostas.",
                        })
                        return
                      }

                      const newWindow = window.open("", "_blank")
                      if (!newWindow) {
                        setShowModal({
                          type: "alert",
                          message:
                            "Seu navegador bloqueou a abertura de uma nova janela. Por favor, permita popups para este site.",
                        })
                        return
                      }

                      // ... existing code for sharing window ...
                    }}
                  />
                ))}

                {betSets.length > 1 && (
                  <div className="flex justify-center pt-4">
                    <button
                      className="bg-gradient-to-br from-red-600 to-red-700 text-white border-none rounded-xl py-3 px-6 cursor-pointer hover:from-red-700 hover:to-red-800 flex items-center gap-2 shadow-lg transition-all duration-300 font-medium"
                      onClick={() => {
                        setShowModal({
                          type: "confirm",
                          message: "Tem certeza que deseja excluir todas as apostas?",
                          onConfirm: () => {
                            setBetSets([])
                            localStorage.removeItem("betSets")
                            setSelectedOdds({})
                            setBetAmount("")
                            setCurrentBetSetId(null)
                            setShowModal({ type: null, message: "", onConfirm: undefined })
                          },
                        })
                      }}
                    >
                      <Trash2 className="w-4 h-4" /> Excluir Todas as Apostas
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Controles de apostas - Visíveis apenas na view de jogos */}
      {activeTab === "gamesView" && (
        <BettingControls
          betAmount={betAmount}
          sumOdds={sumOdds}
          currentBetSetId={currentBetSetId}
          onAmountChange={setBetAmount}
          onSubmit={submitBets}
        />
      )}

      {/* Canvas escondido para gerar imagens */}
      <canvas ref={canvasRef} style={{ display: "none" }} />

      {/* Modais */}
      <CustomModal modal={showModal} onClose={() => setShowModal({ type: null, message: "", onConfirm: undefined })} />
      <WelcomeModal isOpen={showWelcomeModal} onClose={handleWelcomeClose} />
    </div>
  )
}
