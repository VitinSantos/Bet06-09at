"use client"

interface WelcomeModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function WelcomeModal({ isOpen, onClose }: WelcomeModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1c1c1c] border border-[#333] rounded-lg p-6 sm:p-8 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in duration-300">
        <button
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-200 text-xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#2a2a2a]"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="text-center">
          {/* Logo */}
          <div className="mb-6 sm:mb-8">
            <div className="font-bold text-2xl sm:text-3xl">
              <span className="text-white">Varzea⚽</span>
              <span className="text-orange-500">Bet</span>
            </div>
          </div>

          <h2 className="text-white text-xl sm:text-2xl font-bold mb-4 leading-tight">Bem-vindos!</h2>

          <p className="text-gray-300 text-base sm:text-lg mb-6 sm:mb-8 font-medium">
            Acesso somente para maiores de 18 anos
          </p>

          {/* Texto sobre cookies */}
          <div className="bg-[#2a2a2a] border border-[#444] rounded-lg p-4 mb-6">
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Ao acessar, continuar a usar ou navegar neste site, você concorda que podemos usar determinados cookies do
              navegador para melhorar sua experiência ao usar nosso site. Utilizamos cookies apenas para melhorar a sua
              experiência e isso não interfere na sua privacidade.
            </p>
          </div>

          <div className="flex justify-center">
            <button
              onClick={onClose}
              className="bg-gradient-to-br from-orange-500 to-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg"
            >
              Entrar no Site
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
