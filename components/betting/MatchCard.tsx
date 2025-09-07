"use client"

import type { Match, SelectedOdds } from "@/types/betting"

interface MatchCardProps {
  match: Match
  selectedOdds: SelectedOdds
  onSelectOdd: (matchId: string, choice: string, odds: number) => void
}

export default function MatchCard({ match, selectedOdds, onSelectOdd }: MatchCardProps) {
  return (
    <div className="bg-[#1c1c1c] p-3 sm:p-4 rounded-lg border border-[#333] shadow-lg hover:border-[#444] transition-all duration-300 w-full min-h-[220px] sm:min-h-[240px] flex flex-col relative overflow-visible">
      <p className="mb-1 sm:mb-2 text-xs sm:text-sm text-gray-400 font-medium flex-shrink-0">
        <strong>{match.date}</strong>
      </p>
      <h3 className="mb-3 sm:mb-4 text-sm sm:text-base leading-tight text-white font-medium flex-grow min-h-[45px] sm:min-h-[50px] flex items-center">
        {match.title}
      </h3>
      <div className="grid grid-cols-3 gap-2 sm:gap-3 flex-shrink-0 pb-2">
        {match.teams.map((team) => (
          <div key={team.choice} className="flex flex-col items-center">
            <label className="mb-2 text-xs text-gray-300 text-center leading-tight font-medium min-h-[36px] sm:min-h-[40px] flex items-center justify-center px-1">
              {team.name}
            </label>
            <button
              className={`w-full bg-[#2a2a2a] border border-[#444] py-2 sm:py-3 px-1 sm:px-2 text-white rounded-xl cursor-pointer text-xs sm:text-sm font-bold transition-all duration-300 hover:bg-[#3a3a3a] hover:border-[#555] min-h-[48px] sm:min-h-[52px] flex items-center justify-center ${
                selectedOdds[match.id]?.choice === team.choice
                  ? "bg-gradient-to-br from-orange-500 to-orange-600 text-white border-orange-400 shadow-lg transform scale-105"
                  : ""
              }`}
              onClick={() => onSelectOdd(match.id, team.choice, team.odds)}
            >
              {team.odds}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
