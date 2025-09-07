"use client"

import { Trash2 } from "lucide-react"
import type { BetSet } from "@/types/betting"

interface BetSetCardProps {
  betSet: BetSet
  index: number
  onEdit: (betSetId: string) => void
  onDelete: (betSetId: string) => void
  onShare: (betSetId: string) => void
}

export default function BetSetCard({ betSet, index, onEdit, onDelete, onShare }: BetSetCardProps) {
  const totalOdds = betSet.bets.reduce((acc, bet) => acc + bet.odds, 0)
  const amount = Number.parseFloat(betSet.amount || "0")
  const potential = (totalOdds * amount).toFixed(2)

  return (
    <div className="bg-[#1c1c1c] p-4 sm:p-6 rounded-lg border border-[#333] shadow-lg hover:border-[#444] transition-all duration-300">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-2">
        <h3 className="text-lg font-bold text-white">
          Aposta #{index + 1} ({betSet.bets.length} {betSet.bets.length === 1 ? "jogo" : "jogos"})
        </h3>
        <span className="text-xs text-gray-400 bg-[#2a2a2a] px-2 py-1 rounded-full">ID: {betSet.id.slice(-8)}</span>
      </div>

      <div className="space-y-2 mb-4">
        {betSet.bets.map((bet, betIndex) => (
          <div key={betIndex} className="bg-[#2a2a2a] p-3 rounded-lg border border-[#444]">
            <p className="text-sm font-medium text-white mb-1">{bet.match}</p>
            <p className="text-xs text-gray-300">
              <span className="text-orange-400 font-medium">{bet.team}</span> — Odd: {bet.odds}
            </p>
          </div>
        ))}
      </div>

      <hr className="border-[#333] my-4" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 text-sm">
        <div className="bg-[#2a2a2a] p-3 rounded-lg text-center">
          <p className="text-gray-400 text-xs mb-1">Odds Totais</p>
          <p className="text-white font-bold text-lg">{totalOdds.toFixed(2)}</p>
        </div>
        <div className="bg-[#2a2a2a] p-3 rounded-lg text-center">
          <p className="text-gray-400 text-xs mb-1">Valor Apostado</p>
          <p className="text-white font-bold text-lg">R$ {betSet.amount}</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30 p-3 rounded-lg text-center">
          <p className="text-orange-300 text-xs mb-1">Retorno Potencial</p>
          <p className="text-orange-400 font-bold text-lg">R$ {potential}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        <button
          className="flex-1 bg-[#2a2a2a] text-white border border-[#444] rounded-xl py-2 px-4 cursor-pointer hover:bg-[#3a3a3a] hover:border-[#555] transition-all duration-300 font-medium"
          onClick={() => onEdit(betSet.id)}
        >
          Editar
        </button>
        <button
          className="flex-1 bg-gradient-to-br from-red-600 to-red-700 text-white border-none rounded-xl py-2 px-4 cursor-pointer hover:from-red-700 hover:to-red-800 flex items-center justify-center gap-2 shadow-lg transition-all duration-300 font-medium"
          onClick={() => onDelete(betSet.id)}
        >
          <Trash2 className="w-4 h-4" /> Excluir
        </button>
        <button
          className="flex-1 bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white border-none rounded-xl py-2 px-4 cursor-pointer hover:from-[#128C7E] hover:to-[#0d7377] flex items-center justify-center gap-2 shadow-lg transition-all duration-300 font-medium"
          onClick={() => onShare(betSet.id)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          <span className="hidden sm:inline">WhatsApp</span>
          <span className="sm:hidden">Enviar</span>
        </button>
      </div>
    </div>
  )
}
