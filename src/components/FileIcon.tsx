import {
  Folder,
  FolderOpen,
  File,
  FileText,
  FileCode,
  FileImage,
  FileArchive,
  FilePdf
} from '@phosphor-icons/react'
import { FileType } from '@/lib/fileSystem'

interface FileIconProps {
  type: FileType
  isFolder: boolean
  isExpanded?: boolean
  extension?: string
  className?: string
}

export function FileIcon({ type, isFolder, isExpanded, extension, className = '' }: FileIconProps) {
  if (isFolder) {
    return isExpanded ? (
      <FolderOpen className={className} weight="fill" />
    ) : (
      <Folder className={className} weight="fill" />
    )
  }

  switch (type) {
    case 'code':
      return <FileCode className={className} weight="fill" />
    case 'text':
      return <FileText className={className} weight="fill" />
    case 'image':
      return <FileImage className={className} weight="fill" />
    case 'document':
      return <FilePdf className={className} weight="fill" />
    case 'binary':
      return <FileArchive className={className} weight="fill" />
    default:
      return <File className={className} weight="fill" />
  }
}
