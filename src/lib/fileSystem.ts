export type FileType = 'folder' | 'text' | 'code' | 'image' | 'document' | 'binary'

export interface FileItem {
  id: string
  name: string
  type: FileType
  extension?: string
  size: number
  modified: Date
  content?: string
  isFolder: boolean
  children?: FileItem[]
  parentId?: string
}

export const PREVIEW_EXTENSIONS = {
  text: ['.txt', '.md', '.log', '.csv'],
  code: ['.ts', '.tsx', '.js', '.jsx', '.json', '.cs', '.css', '.html', '.xml', '.yaml', '.yml'],
  image: ['.jpg', '.jpeg', '.png', '.gif', '.svg', '.webp'],
  document: ['.pdf'],
  binary: ['.exe', '.dll', '.zip', '.rar', '.7z', '.bin']
}

export function getFileType(filename: string): FileType {
  const ext = filename.substring(filename.lastIndexOf('.')).toLowerCase()
  
  if (PREVIEW_EXTENSIONS.text.includes(ext)) return 'text'
  if (PREVIEW_EXTENSIONS.code.includes(ext)) return 'code'
  if (PREVIEW_EXTENSIONS.image.includes(ext)) return 'image'
  if (PREVIEW_EXTENSIONS.document.includes(ext)) return 'document'
  if (PREVIEW_EXTENSIONS.binary.includes(ext)) return 'binary'
  
  return 'text'
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

const sampleTextContent = `using System;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Media;

namespace FileExplorer
{
    public partial class MainWindow : Window
    {
        private const int DefaultHoverDelay = 400;
        private Timer previewTimer;
        
        public MainWindow()
        {
            InitializeComponent();
            InitializePreviewSystem();
        }
        
        private void InitializePreviewSystem()
        {
            previewTimer = new Timer(DefaultHoverDelay);
            previewTimer.Elapsed += OnPreviewTimerElapsed;
        }
        
        private void OnFileItemHover(object sender, MouseEventArgs e)
        {
            var fileItem = sender as FileListItem;
            if (fileItem != null)
            {
                StartPreviewTimer(fileItem);
            }
        }
    }
}`

const sampleJsonContent = `{
  "name": "file-explorer",
  "version": "1.0.0",
  "description": "Windows file explorer with hover preview",
  "main": "App.xaml",
  "dependencies": {
    "PdfSharp": "1.60.0",
    "System.Windows": "8.0.0"
  },
  "settings": {
    "hoverDelay": 400,
    "maxPreviewLines": 50,
    "maxPreviewSizeKB": 50
  }
}`

const sampleMarkdownContent = `# File Explorer Documentation

## Overview
This file explorer implements hover preview functionality for Windows applications.

## Features
- **Hover Preview**: Display file content on hover
- **Configurable Delay**: Set custom hover delay (200-1000ms)
- **Multi-format Support**: Preview text, code, images, and PDFs
- **Performance**: Optimized for large file lists

## Usage
1. Hover over any file in the list
2. Wait for the preview delay
3. View content in the popup
4. Move mouse away to close

## Supported File Types
- Text files (.txt, .md, .log)
- Code files (.cs, .json, .xml)
- Images (.jpg, .png, .svg)
- Documents (.pdf)
`

const sampleLogContent = `[2024-01-15 10:23:45] INFO: Application started
[2024-01-15 10:23:46] INFO: Loading file system structure
[2024-01-15 10:23:46] DEBUG: Found 127 files in directory
[2024-01-15 10:23:47] INFO: Preview system initialized
[2024-01-15 10:23:47] INFO: Hover delay set to 400ms
[2024-01-15 10:24:12] INFO: User hovered over file: Program.cs
[2024-01-15 10:24:13] INFO: Preview popup displayed
[2024-01-15 10:24:15] INFO: Preview popup closed
[2024-01-15 10:25:32] WARN: File size exceeds preview limit: LargeFile.txt (125KB)
[2024-01-15 10:25:33] INFO: Showing preview limit message
[2024-01-15 10:26:45] INFO: Settings panel opened
[2024-01-15 10:26:52] INFO: Hover delay changed to 600ms
[2024-01-15 10:26:53] INFO: Settings saved
`

export const mockFileSystem: FileItem[] = [
  {
    id: '1',
    name: 'Documentos',
    type: 'folder',
    size: 0,
    modified: new Date('2024-01-10'),
    isFolder: true,
    children: [
      {
        id: '1-1',
        name: 'README.md',
        type: 'text',
        extension: '.md',
        size: 2048,
        modified: new Date('2024-01-12'),
        isFolder: false,
        content: sampleMarkdownContent,
        parentId: '1'
      },
      {
        id: '1-2',
        name: 'Notas.txt',
        type: 'text',
        extension: '.txt',
        size: 1536,
        modified: new Date('2024-01-11'),
        isFolder: false,
        content: 'Estas son mis notas importantes sobre el proyecto.\n\nTarea 1: Implementar vista previa\nTarea 2: Configurar delay de hover\nTarea 3: Agregar soporte para PDFs\nTarea 4: Optimizar rendimiento',
        parentId: '1'
      },
      {
        id: '1-3',
        name: 'Informe.pdf',
        type: 'document',
        extension: '.pdf',
        size: 524288,
        modified: new Date('2024-01-09'),
        isFolder: false,
        parentId: '1'
      }
    ]
  },
  {
    id: '2',
    name: 'Proyecto',
    type: 'folder',
    size: 0,
    modified: new Date('2024-01-15'),
    isFolder: true,
    children: [
      {
        id: '2-1',
        name: 'Program.cs',
        type: 'code',
        extension: '.cs',
        size: 4096,
        modified: new Date('2024-01-15'),
        isFolder: false,
        content: sampleTextContent,
        parentId: '2'
      },
      {
        id: '2-2',
        name: 'MainWindow.xaml.cs',
        type: 'code',
        extension: '.cs',
        size: 8192,
        modified: new Date('2024-01-14'),
        isFolder: false,
        content: sampleTextContent,
        parentId: '2'
      },
      {
        id: '2-3',
        name: 'FilePreview.cs',
        type: 'code',
        extension: '.cs',
        size: 6144,
        modified: new Date('2024-01-14'),
        isFolder: false,
        content: sampleTextContent,
        parentId: '2'
      },
      {
        id: '2-4',
        name: 'Settings.cs',
        type: 'code',
        extension: '.cs',
        size: 3072,
        modified: new Date('2024-01-13'),
        isFolder: false,
        content: sampleTextContent,
        parentId: '2'
      },
      {
        id: '2-5',
        name: 'package.json',
        type: 'code',
        extension: '.json',
        size: 1024,
        modified: new Date('2024-01-15'),
        isFolder: false,
        content: sampleJsonContent,
        parentId: '2'
      }
    ]
  },
  {
    id: '3',
    name: 'Imágenes',
    type: 'folder',
    size: 0,
    modified: new Date('2024-01-08'),
    isFolder: true,
    children: [
      {
        id: '3-1',
        name: 'screenshot.png',
        type: 'image',
        extension: '.png',
        size: 245760,
        modified: new Date('2024-01-08'),
        isFolder: false,
        parentId: '3'
      },
      {
        id: '3-2',
        name: 'logo.svg',
        type: 'image',
        extension: '.svg',
        size: 8192,
        modified: new Date('2024-01-07'),
        isFolder: false,
        parentId: '3'
      },
      {
        id: '3-3',
        name: 'banner.jpg',
        type: 'image',
        extension: '.jpg',
        size: 186368,
        modified: new Date('2024-01-06'),
        isFolder: false,
        parentId: '3'
      }
    ]
  },
  {
    id: '4',
    name: 'Logs',
    type: 'folder',
    size: 0,
    modified: new Date('2024-01-15'),
    isFolder: true,
    children: [
      {
        id: '4-1',
        name: 'application.log',
        type: 'text',
        extension: '.log',
        size: 16384,
        modified: new Date('2024-01-15'),
        isFolder: false,
        content: sampleLogContent,
        parentId: '4'
      },
      {
        id: '4-2',
        name: 'error.log',
        type: 'text',
        extension: '.log',
        size: 4096,
        modified: new Date('2024-01-14'),
        isFolder: false,
        content: '[2024-01-14 15:23:11] ERROR: Failed to load preview for binary file\n[2024-01-14 15:23:12] ERROR: Preview system timeout',
        parentId: '4'
      }
    ]
  },
  {
    id: '5',
    name: 'Configuración.json',
    type: 'code',
    extension: '.json',
    size: 512,
    modified: new Date('2024-01-15'),
    isFolder: false,
    content: sampleJsonContent
  },
  {
    id: '6',
    name: 'README.txt',
    type: 'text',
    extension: '.txt',
    size: 2048,
    modified: new Date('2024-01-10'),
    isFolder: false,
    content: 'Explorador de Archivos con Vista Previa\n\nEste es un explorador de archivos personalizado para Windows que implementa funcionalidad de vista previa al pasar el cursor.\n\nCaracterísticas principales:\n- Vista previa al hacer hover\n- Delay configurable\n- Soporte para múltiples formatos\n- Interfaz tipo Windows Explorer'
  },
  {
    id: '7',
    name: 'Build.exe',
    type: 'binary',
    extension: '.exe',
    size: 1048576,
    modified: new Date('2024-01-12'),
    isFolder: false
  }
]
