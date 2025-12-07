import { motion } from 'framer-motion'
import { Gear } from '@phosphor-icons/react'

interface TrapezoidButtonProps {
  isActive: boolean
  onClick: () => void
}

export function TrapezoidButton({ isActive, onClick }: TrapezoidButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className={`flex items-center justify-center w-9 h-9 rounded transition-all ${
        isActive 
          ? 'bg-accent text-accent-foreground' 
          : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      title="Configuración de Vista Previa"
    >
      <Gear size={18} weight={isActive ? 'fill' : 'regular'} />
    </motion.button>
  )
}
