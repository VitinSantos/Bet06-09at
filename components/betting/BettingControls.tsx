"use client"

interface BettingControlsProps {
  betAmount: string
  sumOdds: number
  currentBetSetId: string | null
  onAmountChange: (amount: string) => void
  onSubmit: () => void
}

export default function BettingControls({
  betAmount,
  sumOdds,
  currentBetSetId,
  onAmountChange,
  onSubmit,
}: BettingControlsProps) {
  const potentialReturn = (sumOdds * Number.parseFloat(betAmount || "0")).toFixed(2)

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#1a1a1a] border-t border-[#333] p-4 sm:p-5 z-50 shadow-2xl">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch">
          <div className="flex-1 max-w-xs">
            <input
              type="number"
              placeholder="Valor da aposta (R$)"
              min="0.01"
              step="0.01"
              max="100"
              className="w-full p-4 border border-[#444] rounded-xl bg-[#222] text-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 min-h-[52px] transition-all duration-300"
              value={betAmount}
              onChange={(e) => onAmountChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onSubmit()
                }
              }}
            />
          </div>
          <button
            className="py-4 px-8 border-none rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-white cursor-pointer hover:from-orange-600 hover:to-orange-700 font-bold shadow-lg transition-all duration-300 text-sm sm:text-base min-h-[52px] whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={onSubmit}
            disabled={!betAmount || Number.parseFloat(betAmount) <= 0}
          >
            {currentBetSetId ? "Atualizar Aposta" : "Criar Aposta"}
          </button>
        </div>

        <div className="text-center text-xs sm:text-sm mt-4 space-y-2">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4 text-gray-300">
            <span>
              Odds totais: <strong className="text-orange-400">{sumOdds.toFixed(2)}</strong>
            </span>
            <span className="hidden sm:inline">|</span>
            <span>
              Retorno potencial: <strong className="text-green-400">R$ {potentialReturn}</strong>
            </span>
          </div>
          <p className="text-xs text-gray-500">Valor máximo: R$ 100,00</p>
        </div>
      </div>
    </div>
  )
}
