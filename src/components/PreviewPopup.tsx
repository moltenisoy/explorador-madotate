import { motion } from 'framer-motion'
import { FileItem, formatFileSize } from '@/lib/fileSystem'
import { X } from '@phosphor-icons/react'

interface PreviewPopupProps {
  file: FileItem
  position: { x: number; y: number }
  maxLines: number
  maxSizeKB: number
}

export function PreviewPopup({ file, position, maxLines, maxSizeKB }: PreviewPopupProps) {
  const maxSizeBytes = maxSizeKB * 1024

  const renderPreview = () => {
    if (file.isFolder) {
      return (
        <div className="text-muted-foreground text-sm">
          Las carpetas no tienen vista previa
        </div>
      )
    }

    if (file.type === 'binary') {
      return (
        <div className="space-y-2">
          <p className="text-muted-foreground text-sm">
            Archivo binario - No se puede previsualizar
          </p>
          <div className="text-xs space-y-1 pt-2 border-t border-border">
            <div><span className="text-muted-foreground">Tamaño:</span> {formatFileSize(file.size)}</div>
            <div><span className="text-muted-foreground">Tipo:</span> {file.extension?.toUpperCase()}</div>
          </div>
        </div>
      )
    }

    if (file.type === 'document') {
      return (
        <div className="space-y-2">
          <p className="text-muted-foreground text-sm">
            Vista previa de PDF no disponible en web
          </p>
          <div className="text-xs space-y-1 pt-2 border-t border-border">
            <div><span className="text-muted-foreground">Tamaño:</span> {formatFileSize(file.size)}</div>
            <div><span className="text-muted-foreground">Páginas:</span> Múltiples</div>
          </div>
        </div>
      )
    }

    if (file.type === 'image') {
      return (
        <div className="space-y-2">
          <div className="bg-muted/30 rounded p-2 flex items-center justify-center" style={{ minHeight: '150px' }}>
            <div className="text-center text-muted-foreground text-sm">
              <FileImage className="mx-auto mb-2" size={48} />
              <p>Vista previa de imagen</p>
              <p className="text-xs mt-1">{file.extension?.toUpperCase()}</p>
            </div>
          </div>
          <div className="text-xs space-y-1 pt-2 border-t border-border">
            <div><span className="text-muted-foreground">Tamaño:</span> {formatFileSize(file.size)}</div>
          </div>
        </div>
      )
    }

    if (file.size > maxSizeBytes) {
      return (
        <div className="text-muted-foreground text-sm space-y-2">
          <p>⚠ Archivo demasiado grande para vista previa</p>
          <div className="text-xs space-y-1 pt-2 border-t border-border">
            <div><span className="text-muted-foreground">Tamaño:</span> {formatFileSize(file.size)}</div>
            <div><span className="text-muted-foreground">Límite:</span> {maxSizeKB} KB</div>
          </div>
        </div>
      )
    }

    if (!file.content) {
      return (
        <div className="text-muted-foreground text-sm">
          Sin contenido disponible
        </div>
      )
    }

    const lines = file.content.split('\n')
    const displayLines = lines.slice(0, maxLines)
    const truncated = lines.length > maxLines

    return (
      <div className="space-y-2">
        <pre className="text-xs font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap break-words">
          {displayLines.map((line, index) => (
            <div key={index} className="hover:bg-muted/30">
              <span className="text-muted-foreground select-none mr-3 inline-block w-8 text-right">
                {index + 1}
              </span>
              <span>{line || ' '}</span>
            </div>
          ))}
        </pre>
        {truncated && (
          <div className="text-xs text-muted-foreground italic pt-2 border-t border-border">
            ... {lines.length - maxLines} líneas más (total: {lines.length} líneas)
          </div>
        )}
        <div className="text-xs text-muted-foreground pt-2 border-t border-border">
          {formatFileSize(file.size)} • {file.extension?.toUpperCase()}
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.15 }}
      className="fixed z-50 bg-card border-2 border-accent rounded-lg shadow-2xl overflow-hidden"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        maxWidth: '500px',
        maxHeight: '600px',
        minWidth: '320px'
      }}
    >
      <div className="bg-accent text-accent-foreground px-3 py-2 flex items-center justify-between">
        <span className="font-semibold text-sm truncate">{file.name}</span>
      </div>
      <div className="p-4 overflow-auto" style={{ maxHeight: '540px' }}>
        {renderPreview()}
      </div>
    </motion.div>
  )
}

function FileImage({ className, size }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <rect x="4" y="4" width="16" height="16" rx="2" opacity="0.3" />
      <path d="M18 4H6C4.9 4 4 4.9 4 6v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H6V6h12v12zM9 13l2.5 3.01L15 12l3 4H6l3-3z" />
    </svg>
  )
}
