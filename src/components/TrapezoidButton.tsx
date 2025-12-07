import { motion } from 'framer-motion'

interface TrapezoidButtonProps {
  isActive: boolean
  onClick: () => void
}

export function TrapezoidButton({ isActive, onClick }: TrapezoidButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className="relative flex items-center justify-center w-10 h-7 cursor-pointer group"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      title="Activar Modo Madotate (Ctrl+Alt+M)"
    >
      <svg
        width="32"
        height="24"
        viewBox="0 0 32 24"
        className="transition-all duration-150"
      >
        <path
          d="M 6 0 L 26 0 L 32 24 L 0 24 Z"
          className={`transition-all duration-150 ${
            isActive
              ? 'fill-accent drop-shadow-[0_0_8px_rgba(100,200,255,0.6)]'
              : 'fill-muted-foreground group-hover:fill-accent/80'
          }`}
        />
      </svg>
      {isActive && (
        <motion.div
          className="absolute inset-0 bg-accent/20 rounded"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </motion.button>
  )
}
