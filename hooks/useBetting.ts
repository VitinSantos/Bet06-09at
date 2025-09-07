"use client"

import { useState, useEffect } from "react"
import type { BetSet, SelectedOdds, ModalState } from "@/types/betting"

export function useBetting() {
  const [selectedOdds, setSelectedOdds] = useState<SelectedOdds>({})
  const [betAmount, setBetAmount] = useState("")
  const [betSets, setBetSets] = useState<BetSet[]>([])
  const [currentBetSetId, setCurrentBetSetId] = useState<string | null>(null)
  const [showModal, setShowModal] = useState<ModalState>({ type: null, message: "", onConfirm: undefined })

  // Carregar apostas salvas ao iniciar
  useEffect(() => {
    const savedBetSets = localStorage.getItem("betSets")
    if (savedBetSets) {
      setBetSets(JSON.parse(savedBetSets))
    }
  }, [])

  // Calcular soma das odds
  const sumOdds = Object.values(selectedOdds).reduce((acc, curr) => acc + curr.odds, 0)

  return {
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
  }
}
