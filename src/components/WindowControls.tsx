import { Minus, Square, X } from '@phosphor-icons/react'

interface WindowControlsProps {
  onMinimize: () => void
  onMaximize: () => void
  onClose: () => void
  isMaximized: boolean
}

export function WindowControls({ onMinimize, onMaximize, onClose, isMaximized }: WindowControlsProps) {
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={onMinimize}
        className="w-11 h-full flex items-center justify-center hover:bg-white/10 transition-colors"
        title="Minimizar"
      >
        <Minus weight="bold" className="text-white" />
      </button>
      <button
        onClick={onMaximize}
        className="w-11 h-full flex items-center justify-center hover:bg-white/10 transition-colors"
        title={isMaximized ? "Restaurar" : "Maximizar"}
      >
        <Square weight="bold" className="text-white" />
      </button>
      <button
        onClick={onClose}
        className="w-11 h-full flex items-center justify-center hover:bg-destructive transition-colors"
        title="Cerrar"
      >
        <X weight="bold" className="text-white" />
      </button>
    </div>
  )
}
