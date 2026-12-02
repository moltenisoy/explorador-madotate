import { useState, useRef, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { toast, Toaster } from 'sonner'
import { useKV } from '@github/spark/hooks'
import { DesktopWindow } from './components/DesktopWindow'
import { FileListItem } from './components/FileListItem'
import { PreviewPopup } from './components/PreviewPopup'
import { SettingsPanel, PreviewSettings } from './components/SettingsPanel'
import { mockFileSystem, FileItem } from './lib/fileSystem'
import { Gear, FolderOpen } from '@phosphor-icons/react'
import { ScrollArea } from './components/ui/scroll-area'
import { Separator } from './components/ui/separator'

const DEFAULT_SETTINGS: PreviewSettings = {
  hoverDelay: 400,
  maxLines: 50,
  maxSizeKB: 50
}

function App() {
  const [files] = useState<FileItem[]>(mockFileSystem)
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set())
  const [hoveredFile, setHoveredFile] = useState<FileItem | null>(null)
  const [previewPosition, setPreviewPosition] = useState({ x: 0, y: 0 })
  const [showPreview, setShowPreview] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  
  const [settings, setSettings] = useKV<PreviewSettings>('preview-settings', DEFAULT_SETTINGS)
  
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const currentSettings = settings || DEFAULT_SETTINGS

  const handleFileHover = (file: FileItem, event: React.MouseEvent) => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current)
    }

    setHoveredFile(file)
    setShowPreview(false)

    if (file.isFolder) {
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    let x = rect.right + 10
    let y = rect.top

    if (x + 500 > window.innerWidth) {
      x = rect.left - 510
    }

    if (y + 600 > window.innerHeight) {
      y = window.innerHeight - 610
    }

    if (y < 10) {
      y = 10
    }

    setPreviewPosition({ x, y })

    hoverTimerRef.current = setTimeout(() => {
      setShowPreview(true)
    }, currentSettings.hoverDelay)
  }

  const handleHoverEnd = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current)
    }
    setShowPreview(false)
    setHoveredFile(null)
  }

  const handleToggleFolder = (folderId: string) => {
    setExpandedFolders(prev => {
      const newSet = new Set(prev)
      if (newSet.has(folderId)) {
        newSet.delete(folderId)
      } else {
        newSet.add(folderId)
      }
      return newSet
    })
  }

  const handleSettingsChange = (newSettings: PreviewSettings) => {
    setSettings(newSettings)
    toast.success('Configuración guardada', { duration: 1500 })
  }

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current)
      }
    }
  }, [])

  return (
    <>
      <Toaster position="top-center" />
      <DesktopWindow
        title="Explorador de Archivos"
        onMadotateToggle={() => setSettingsOpen(true)}
        isMadotateActive={settingsOpen}
      >
        <div className="flex flex-col h-full">
          <div className="bg-muted/30 px-4 py-3 flex items-center justify-between border-b border-border">
            <div className="flex items-center gap-2">
              <FolderOpen size={20} weight="fill" className="text-primary" />
              <span className="font-semibold text-sm">Vista de Archivos</span>
              <span className="text-xs text-muted-foreground ml-2">
                ({files.length} elementos)
              </span>
            </div>
            <button
              onClick={() => setSettingsOpen(true)}
              className={`p-2 rounded transition-colors ${
                settingsOpen ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
              }`}
              title="Configuración"
            >
              <Gear size={18} weight={settingsOpen ? 'fill' : 'regular'} />
            </button>
          </div>

          <div className="flex-1 bg-background">
            <div className="px-4 py-2 bg-muted/20 border-b border-border">
              <div className="flex items-center text-xs font-medium text-muted-foreground">
                <div className="flex-1 pl-12">Nombre</div>
                <div className="hidden sm:block" style={{ width: '100px' }}>Tamaño</div>
                <div className="hidden md:block" style={{ width: '140px' }}>Fecha modificación</div>
              </div>
            </div>
            
            <ScrollArea className="h-full">
              <div className="min-h-[500px]">
                {files.map(file => (
                  <FileListItem
                    key={file.id}
                    file={file}
                    depth={0}
                    onHover={handleFileHover}
                    onHoverEnd={handleHoverEnd}
                    onToggleFolder={handleToggleFolder}
                    isExpanded={expandedFolders.has(file.id)}
                  />
                ))}
              </div>
            </ScrollArea>
          </div>

          <Separator />
          
          <div className="bg-muted/30 px-4 py-2 text-xs text-muted-foreground border-t border-border">
            <div className="flex items-center justify-between">
              <span>Delay de hover: {currentSettings.hoverDelay}ms</span>
              <span>Máx. líneas: {currentSettings.maxLines}</span>
              <span>Máx. tamaño: {currentSettings.maxSizeKB}KB</span>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showPreview && hoveredFile && (
            <PreviewPopup
              file={hoveredFile}
              position={previewPosition}
              maxLines={currentSettings.maxLines}
              maxSizeKB={currentSettings.maxSizeKB}
            />
          )}
        </AnimatePresence>
      </DesktopWindow>

      <AnimatePresence>
        {settingsOpen && (
          <SettingsPanel
            isOpen={settingsOpen}
            settings={currentSettings}
            onClose={() => setSettingsOpen(false)}
            onSettingsChange={handleSettingsChange}
          />
        )}
      </AnimatePresence>
    </>
  )
}

export default App
