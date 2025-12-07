import { motion } from 'framer-motion'
import { X } from '@phosphor-icons/react'
import { Slider } from './ui/slider'
import { Label } from './ui/label'

export interface PreviewSettings {
  hoverDelay: number
  maxLines: number
  maxSizeKB: number
}

interface SettingsPanelProps {
  isOpen: boolean
  settings: PreviewSettings
  onClose: () => void
  onSettingsChange: (settings: PreviewSettings) => void
}

export function SettingsPanel({ isOpen, settings, onClose, onSettingsChange }: SettingsPanelProps) {
  if (!isOpen) return null

  const handleHoverDelayChange = (value: number[]) => {
    onSettingsChange({ ...settings, hoverDelay: value[0] })
  }

  const handleMaxLinesChange = (value: number[]) => {
    onSettingsChange({ ...settings, maxLines: value[0] })
  }

  const handleMaxSizeChange = (value: number[]) => {
    onSettingsChange({ ...settings, maxSizeKB: value[0] })
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />
      
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed right-0 top-0 h-full w-80 bg-card border-l border-border shadow-2xl z-50 flex flex-col"
      >
        <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center justify-between">
          <h2 className="font-semibold">Configuración</h2>
          <button
            onClick={onClose}
            className="hover:bg-white/10 rounded p-1 transition-colors"
          >
            <X size={20} weight="bold" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6 space-y-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="hover-delay" className="text-sm font-medium">
                Delay de Hover
              </Label>
              <span className="text-sm text-muted-foreground">{settings.hoverDelay}ms</span>
            </div>
            <Slider
              id="hover-delay"
              min={200}
              max={1000}
              step={50}
              value={[settings.hoverDelay]}
              onValueChange={handleHoverDelayChange}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground">
              Tiempo de espera antes de mostrar la vista previa
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="max-lines" className="text-sm font-medium">
                Líneas Máximas
              </Label>
              <span className="text-sm text-muted-foreground">{settings.maxLines}</span>
            </div>
            <Slider
              id="max-lines"
              min={10}
              max={100}
              step={5}
              value={[settings.maxLines]}
              onValueChange={handleMaxLinesChange}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground">
              Número máximo de líneas a mostrar en vista previa
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="max-size" className="text-sm font-medium">
                Tamaño Máximo
              </Label>
              <span className="text-sm text-muted-foreground">{settings.maxSizeKB} KB</span>
            </div>
            <Slider
              id="max-size"
              min={10}
              max={200}
              step={10}
              value={[settings.maxSizeKB]}
              onValueChange={handleMaxSizeChange}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground">
              Tamaño máximo de archivo para generar vista previa
            </p>
          </div>

          <div className="pt-6 border-t border-border">
            <h3 className="text-sm font-semibold mb-3">Valores Predeterminados</h3>
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex justify-between">
                <span>Hover Delay:</span>
                <span>400ms</span>
              </div>
              <div className="flex justify-between">
                <span>Líneas Máximas:</span>
                <span>50</span>
              </div>
              <div className="flex justify-between">
                <span>Tamaño Máximo:</span>
                <span>50 KB</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  )
}
