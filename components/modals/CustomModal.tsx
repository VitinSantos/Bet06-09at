"use client"

import type { ModalState } from "@/types/betting"

interface CustomModalProps {
  modal: ModalState
  onClose: () => void
}

export default function CustomModal({ modal, onClose }: CustomModalProps) {
  if (!modal.type) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1c1c1c] border border-[#333] rounded-lg p-6 max-w-sm w-full shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="text-center">
          <div className="mb-4">
            {modal.type === "alert" ? (
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-white text-xl font-bold">!</span>
              </div>
            ) : (
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-white text-xl font-bold">?</span>
              </div>
            )}
          </div>

          <p className="text-white mb-6 text-sm leading-relaxed">{modal.message}</p>

          <div className="flex gap-3 justify-center">
            {modal.type === "confirm" && (
              <button
                className="px-4 py-2 bg-[#2a2a2a] text-white border border-[#444] rounded-lg hover:bg-[#3a3a3a] transition-all duration-300 font-medium"
                onClick={onClose}
              >
                Cancelar
              </button>
            )}

            <button
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                modal.type === "alert"
                  ? "bg-gradient-to-br from-orange-500 to-orange-600 text-[#121212] hover:from-orange-600 hover:to-orange-700"
                  : "bg-gradient-to-br from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800"
              }`}
              onClick={() => {
                if (modal.onConfirm) {
                  modal.onConfirm()
                } else {
                  onClose()
                }
              }}
            >
              {modal.type === "alert" ? "OK" : "Confirmar"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
