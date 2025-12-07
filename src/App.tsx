import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { toast, Toaster } from 'sonner'
import { DesktopWindow } from './components/DesktopWindow'

function App() {
  const [isMadotateMode, setIsMadotateMode] = useState(false)

  const toggleMadotateMode = () => {
    setIsMadotateMode(prev => {
      const newState = !prev
      toast.success(
        newState ? '✓ Modo Madotate Activado' : '○ Modo Madotate Desactivado',
        {
          duration: 2000,
        }
      )
      return newState
    })
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.altKey && event.key === 'm') {
        event.preventDefault()
        toggleMadotateMode()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      <Toaster position="top-center" />
      <DesktopWindow
        title="Explorador Madotate"
        onMadotateToggle={toggleMadotateMode}
        isMadotateActive={isMadotateMode}
      >
        <div className="flex items-center justify-center h-full p-6">
          <motion.div
            className="text-center"
            key={isMadotateMode ? 'active' : 'inactive'}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.p
              className={`text-4xl font-bold tracking-tight ${
                isMadotateMode ? 'text-accent' : 'text-muted-foreground'
              }`}
              animate={isMadotateMode ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              {isMadotateMode ? '✓ Modo Madotate Activado' : 'Modo Madotate aún no activado'}
            </motion.p>
            <p className="mt-4 text-muted-foreground text-sm">
              {isMadotateMode
                ? 'El modo está activo. Haz clic en el botón trapezoidal o presiona Ctrl+Alt+M para desactivar.'
                : 'Haz clic en el botón trapezoidal gris en la barra de título o presiona Ctrl+Alt+M para activar.'}
            </p>
            <div className="mt-8 inline-block bg-muted/50 px-4 py-2 rounded">
              <p className="text-xs text-muted-foreground font-medium">
                Atajo de teclado: <span className="font-bold text-foreground">Ctrl + Alt + M</span>
              </p>
            </div>
          </motion.div>
        </div>
      </DesktopWindow>
    </>
  )
}

export default App