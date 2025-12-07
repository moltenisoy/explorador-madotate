import { useState, useRef, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { WindowControls } from './WindowControls'
import { TrapezoidButton } from './TrapezoidButton'

interface DesktopWindowProps {
  title: string
  children: ReactNode
  onMadotateToggle: () => void
  isMadotateActive: boolean
}

export function DesktopWindow({ title, children, onMadotateToggle, isMadotateActive }: DesktopWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false)
  const constraintsRef = useRef(null)

  const handleMinimize = () => {
    console.log('Minimizar (simulado en web)')
  }

  const handleMaximize = () => {
    setIsMaximized(!isMaximized)
  }

  const handleClose = () => {
    console.log('Cerrar (simulado en web)')
  }

  return (
    <div ref={constraintsRef} className="w-screen h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        drag={!isMaximized}
        dragConstraints={constraintsRef}
        dragElastic={0}
        dragMomentum={false}
        className={`bg-card rounded-lg overflow-hidden transition-all duration-300 ${
          isMaximized ? 'w-full h-full' : 'w-[1000px] h-[700px]'
        }`}
        style={{
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), 0 0 1px rgba(0, 0, 0, 0.2)',
          minWidth: isMaximized ? '100%' : '600px',
          minHeight: isMaximized ? '100%' : '400px',
        }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex flex-col h-full">
          <div className="bg-secondary text-secondary-foreground h-10 flex items-center justify-between px-3 select-none cursor-move">
            <div className="flex items-center gap-3">
              <TrapezoidButton isActive={isMadotateActive} onClick={onMadotateToggle} />
              <span className="text-sm font-semibold tracking-normal">{title}</span>
            </div>
            <WindowControls
              onMinimize={handleMinimize}
              onMaximize={handleMaximize}
              onClose={handleClose}
              isMaximized={isMaximized}
            />
          </div>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
