# Explorador de Archivos con Vista Previa

A Windows Explorer-style file explorer built with **React**, **TypeScript**, and **Vite**.
Hovering over a file for a configurable delay shows a floating preview popup with its
contents or metadata, without opening the file.

## Features

- Hierarchical file/folder list with icons, sizes, and modified dates
- Hover preview with a configurable delay (200–1000 ms)
- Text and code preview with line numbers and truncation indicators
- Graceful handling of images, PDFs, and binary files
- Persistent user settings (hover delay, max lines, max file size)
- Settings panel with live application of changes
- Responsive layout for desktop and mobile

## Tech Stack

- React 19 + TypeScript
- Vite (SWC) + Tailwind CSS
- Framer Motion
- Radix UI / shadcn-style components
- `@github/spark` (KV persistence and Spark tooling)

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for production

```bash
npm run build
npm run preview
```

## Available Scripts

| Script     | Description                                      |
| ---------- | ------------------------------------------------ |
| `dev`      | Start the Vite development server                |
| `build`    | Type-check (`tsc -b`) and build for production   |
| `lint`     | Run ESLint across the project                    |
| `preview`  | Preview the production build locally             |
| `optimize` | Optimize Vite dependencies                       |

## Project Structure

```
src/
  App.tsx                 # Main application and hover orchestration
  components/
    DesktopWindow.tsx     # Window chrome and drag handling
    FileListItem.tsx      # File/folder row with hover handlers
    FileIcon.tsx          # Icon mapping by file type
    PreviewPopup.tsx      # Floating preview popup
    SettingsPanel.tsx     # Persistent settings UI
  lib/
    fileSystem.ts         # Types, helpers, and mock file system
  components/ui/          # Reusable UI primitives
```

## Configuration

Open the settings panel (gear icon) to adjust:

- **Hover delay**: 200–1000 ms (default 400 ms)
- **Max preview lines**: 10–100 (default 50)
- **Max preview size**: 10–200 KB (default 50 KB)

Settings are persisted automatically and apply immediately.

## License

Spark Template files and resources from GitHub are licensed under the MIT License.
Copyright GitHub, Inc. Application code is provided as-is.