"use client"

interface NavigationProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="flex justify-between bg-[#212121] px-4 border-b-2 border-[#212121]">
      <button
        className={`flex-1 border-none py-3 sm:py-4 cursor-pointer relative text-sm sm:text-base font-medium transition-colors ${
          activeTab === "gamesView" ? "text-orange-500" : "text-gray-500 hover:text-gray-300"
        }`}
        onClick={() => onTabChange("gamesView")}
      >
        Jogos
        {activeTab === "gamesView" && (
          <span className="absolute bottom-[-2px] left-0 right-0 h-1 bg-orange-500 rounded-t"></span>
        )}
      </button>
      <button
        className={`flex-1 border-none py-3 sm:py-4 cursor-pointer relative text-sm sm:text-base font-medium transition-colors ${
          activeTab === "longtermView" ? "text-orange-500" : "text-gray-500 hover:text-gray-300"
        }`}
        onClick={() => onTabChange("longtermView")}
      >
        <span className="hidden sm:inline">Apostas de Longo Prazo</span>
        <span className="sm:hidden">Apostas</span>
        {activeTab === "longtermView" && (
          <span className="absolute bottom-[-2px] left-0 right-0 h-1 bg-orange-500 rounded-t"></span>
        )}
      </button>
    </nav>
  )
}
