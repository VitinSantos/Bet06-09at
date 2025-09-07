"use client"

import { Search } from "lucide-react"

interface HeaderProps {
  searchQuery: string
  onSearchChange: (query: string) => void
}

export default function Header({ searchQuery, onSearchChange }: HeaderProps) {
  return (
    <>
      {/* Marquee Banner */}
      <div className="bg-orange-500 py-2 overflow-hidden whitespace-nowrap relative">
        <div className="marquee-content inline-block animate-marquee">
          ⚽🥅 🔥Os melhores jogos da Várzea ⚽🥅 🔥Os melhores jogos da Várzea ⚽🥅 🔥Os melhores jogos da Várzea ⚽🥅
          🔥Os melhores jogos da Várzea ⚽🥅 🔥Os melhores jogos da Várzea ⚽🥅 🔥Os melhores jogos da Várzea ⚽🥅 🔥Os
          melhores jogos da Várzea ⚽🥅 🔥Os melhores jogos da Várzea ⚽🥅 🔥Os melhores jogos da Várzea ⚽🥅
        </div>
      </div>

      {/* Brand Bar com barra de pesquisa */}
      <header className="flex flex-col sm:flex-row justify-between items-center bg-[#1e1e1e] p-3 sm:p-4 gap-3 sm:gap-0">
        <div
          className="font-bold text-xl sm:text-2xl whitespace-nowrap select-none cursor-pointer order-1 sm:order-none"
          onClick={() => window.location.reload()}
          style={{ userSelect: "none" }}
        >
          <span className="text-white">Varzea⚽</span>
          <span className="text-orange-500">Bet</span>
        </div>

        <div className="relative w-full sm:w-auto max-w-[280px] sm:max-w-[240px] order-2 sm:order-none">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Pesquisar jogos ou times..."
            className="w-full py-2 sm:py-1.5 pl-9 pr-8 bg-[#2a2a2a] border border-[#444] rounded-full text-white text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 min-h-[44px]"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-white transition-colors"
              onClick={() => onSearchChange("")}
            >
              ✕
            </button>
          )}
        </div>
      </header>
    </>
  )
}
