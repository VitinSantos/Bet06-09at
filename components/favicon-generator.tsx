"use client"
import { useEffect } from "react"

export default function FaviconGenerator() {
  useEffect(() => {
    // Função para gerar o favicon
    const generateFavicon = (size: number) => {
      const canvas = document.createElement("canvas")
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext("2d")

      if (!ctx) return null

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
    const favicon16 = generateFavicon(16)
    const favicon32 = generateFavicon(32)
    const favicon180 = generateFavicon(180)

    // Criar e adicionar os links dos favicons
    if (favicon16) {
      const link16 = document.createElement("link")
      link16.rel = "icon"
      link16.type = "image/png"
      link16.sizes = "16x16"
      link16.href = favicon16
      document.head.appendChild(link16)
    }

    if (favicon32) {
      const link32 = document.createElement("link")
      link32.rel = "icon"
      link32.type = "image/png"
      link32.sizes = "32x32"
      link32.href = favicon32
      document.head.appendChild(link32)
    }

    if (favicon180) {
      const linkApple = document.createElement("link")
      linkApple.rel = "apple-touch-icon"
      linkApple.sizes = "180x180"
      linkApple.href = favicon180
      document.head.appendChild(linkApple)
    }

    // Gerar favicon.ico (usando o de 32px)
    if (favicon32) {
      const linkIco = document.createElement("link")
      linkIco.rel = "icon"
      linkIco.href = favicon32
      document.head.appendChild(linkIco)
    }
  }, [])

  return null
}
