import { useState } from 'react'
import { FileItem, formatFileSize, formatDate } from '@/lib/fileSystem'
import { FileIcon } from './FileIcon'
import { CaretRight, CaretDown } from '@phosphor-icons/react'

interface FileListItemProps {
  file: FileItem
  depth: number
  onHover: (file: FileItem, event: React.MouseEvent) => void
  onHoverEnd: () => void
  onToggleFolder?: (fileId: string) => void
  isExpanded?: boolean
}

export function FileListItem({
  file,
  depth,
  onHover,
  onHoverEnd,
  onToggleFolder,
  isExpanded = false
}: FileListItemProps) {
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseEnter = (e: React.MouseEvent) => {
    setIsHovered(true)
    onHover(file, e)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    onHoverEnd()
  }

  const handleClick = () => {
    if (file.isFolder && onToggleFolder) {
      onToggleFolder(file.id)
    }
  }

  return (
    <div>
      <div
        className={`flex items-center gap-3 px-4 py-2 cursor-pointer transition-colors select-none ${
          isHovered ? 'bg-accent/10' : 'hover:bg-muted/50'
        }`}
        style={{ paddingLeft: `${depth * 20 + 16}px` }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {file.isFolder && (
          <div className="w-4 flex items-center justify-center text-muted-foreground">
            {isExpanded ? <CaretDown size={14} weight="bold" /> : <CaretRight size={14} weight="bold" />}
          </div>
        )}
        {!file.isFolder && <div className="w-4" />}
        
        <FileIcon
          type={file.type}
          isFolder={file.isFolder}
          isExpanded={isExpanded}
          extension={file.extension}
          className={`text-${getFileColor(file.type)} flex-shrink-0`}
        />
        
        <div className="flex-1 min-w-0">
          <span className="text-sm font-medium truncate">{file.name}</span>
        </div>
        
        <div className="text-xs text-muted-foreground hidden sm:block" style={{ width: '100px' }}>
          {file.isFolder ? '—' : formatFileSize(file.size)}
        </div>
        
        <div className="text-xs text-muted-foreground hidden md:block" style={{ width: '140px' }}>
          {formatDate(file.modified)}
        </div>
      </div>
      
      {file.isFolder && isExpanded && file.children && (
        <div>
          {file.children.map(child => (
            <FileListItem
              key={child.id}
              file={child}
              depth={depth + 1}
              onHover={onHover}
              onHoverEnd={onHoverEnd}
              onToggleFolder={onToggleFolder}
              isExpanded={false}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function getFileColor(type: string): string {
  switch (type) {
    case 'folder': return 'yellow-600'
    case 'code': return 'blue-500'
    case 'text': return 'gray-600'
    case 'image': return 'green-500'
    case 'document': return 'red-500'
    case 'binary': return 'purple-500'
    default: return 'gray-600'
  }
}
