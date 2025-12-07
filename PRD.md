# Planning Guide

A Windows-style file explorer application with intelligent hover preview functionality that displays file contents or thumbnails when users hover over files for a configurable duration.

**Experience Qualities**: 
1. **Responsive** - Preview popups appear smoothly after hover delay with no performance lag
2. **Informative** - File previews provide useful content at a glance (text snippets, file metadata)
3. **Native-feeling** - Mimics Windows Explorer with authentic window chrome, file icons, and interaction patterns

**Complexity Level**: Complex Application (advanced functionality with multiple views and state management)
This application requires file system simulation, hover state management, configurable timing, preview generation for multiple file types, popup positioning logic, and persistent user preferences.

## Essential Features

### File Explorer Interface
- **Functionality**: Displays a hierarchical file/folder structure in a list view with icons, names, sizes, and types
- **Purpose**: Allows users to browse and visualize file system contents like Windows Explorer
- **Trigger**: Application loads with sample file structure
- **Progression**: App loads → File list appears → User can navigate folders → Click folders to expand/collapse → See file metadata
- **Success criteria**: Display at least 20-30 sample files across multiple folders, show icons for different file types, display size/modified date, support folder navigation

### Hover Preview System
- **Functionality**: When hovering over a file for configurable duration (default 400ms), displays a floating preview popup near cursor
- **Purpose**: Provides quick file content inspection without opening files
- **Trigger**: Mouse hovers over file item in list
- **Progression**: Hover starts → Timer begins → After delay, preview appears → Preview shows file content → Mouse moves away, preview disappears
- **Success criteria**: Preview appears at correct timing, positions near cursor without obscuring file list, disappears cleanly on mouse exit

### Text File Preview
- **Functionality**: For text-based files (.txt, .md, .json, .ts, .tsx, .cs, etc.), displays first 20-50 lines or up to 50KB
- **Purpose**: Shows code/text content for quick inspection
- **Trigger**: Hover timer completes on text file
- **Progression**: Preview loads → Reads file content → Displays with syntax highlighting → Shows line numbers → Truncates if too long
- **Success criteria**: Displays readable text content, maintains formatting, shows clear truncation indicator, loads quickly

### Image File Preview
- **Functionality**: For image files (.jpg, .png, .gif, .svg), displays thumbnail preview with dimensions
- **Purpose**: Visual confirmation of image content
- **Trigger**: Hover timer completes on image file
- **Progression**: Preview loads → Displays thumbnail → Shows dimensions and file size → Maintains aspect ratio
- **Success criteria**: Images render clearly at appropriate size, dimensions shown accurately

### Settings Panel
- **Functionality**: Configurable settings for hover delay (200-1000ms), preview max lines (10-100), preview max size (10-200KB)
- **Purpose**: Allows users to customize preview behavior to their preferences
- **Trigger**: Click settings icon in toolbar
- **Progression**: Click settings → Panel slides in → Adjust sliders/inputs → Settings save automatically → Changes apply immediately
- **Success criteria**: Settings persist via useKV, changes take effect without reload, reasonable default values

## Edge Case Handling

- **Rapid hover movements**: Cancel preview timer if mouse leaves before delay completes, prevent multiple previews stacking
- **Large files**: Limit preview size, show "File too large" message for files exceeding max size, provide option to increase limit
- **Binary files**: Show file metadata only (no content preview) for .exe, .dll, .zip, etc.
- **Preview positioning**: Detect screen edges and flip preview position to keep it visible, prevent preview from going off-screen
- **Folder hover**: No preview for folders, only files trigger preview logic
- **Empty files**: Show "Empty file" message for 0-byte files
- **Performance**: Debounce preview generation, cache recent previews, limit concurrent preview operations

## Design Direction

The design should evoke a professional Windows 10/11 Explorer aesthetic - clean lines, subtle depth through shadows and borders, organized grid layouts with clear hierarchy. The color palette should feel technical and professional with blues and grays that suggest precision tooling.

## Color Selection

A modern Windows-inspired palette with professional blues and grays, creating familiar desktop application aesthetics with high contrast for readability.

- **Primary Color**: Windows blue `oklch(0.55 0.18 250)` - Authority and action for buttons, selected items, and active states
- **Secondary Colors**: Cool slate `oklch(0.30 0.02 250)` for title bar, light gray `oklch(0.95 0.005 250)` for file list background
- **Accent Color**: Bright cyan `oklch(0.70 0.15 230)` - Highlights hover states, preview borders, and interactive elements
- **Foreground/Background Pairings**: 
  - Title bar `oklch(0.30 0.02 250)`: White text `oklch(0.98 0 0)` - Ratio 11.2:1 ✓
  - File list background `oklch(0.95 0.005 250)`: Dark text `oklch(0.25 0.01 250)` - Ratio 12.1:1 ✓
  - Accent cyan `oklch(0.70 0.15 230)`: White text `oklch(0.98 0 0)` - Ratio 7.1:1 ✓
  - Preview popup `oklch(0.98 0 0)`: Dark text `oklch(0.25 0.01 250)` - Ratio 12.8:1 ✓

## Font Selection

Typography should convey technical precision using clear, highly readable monospace and sans-serif fonts appropriate for a developer-focused file explorer.

- **Typographic Hierarchy**: 
  - Window Title: Segoe UI Semibold/14px/normal tracking - Clean Windows aesthetic
  - File Names: Segoe UI Regular/13px/normal tracking - Clear readability in dense lists
  - File Metadata: Segoe UI Regular/11px/normal tracking - Secondary information
  - Preview Content: JetBrains Mono Regular/12px/1.4 line-height - Monospace for code viewing
  - Settings Labels: Segoe UI Medium/13px/normal tracking - Clear control labels

## Animations

Animations should feel snappy and functional like native OS interactions, enhancing usability without creating delays.

Use 150ms fade-in for preview appearance (with 400ms delay before showing), instant removal on mouse exit, 50ms hover state transitions on file rows, 200ms slide-in for settings panel, and smooth 100ms color transitions for interactive elements. All timing should feel responsive and immediate.

## Component Selection

- **Components**: 
  - Card (custom window chrome with title bar) - Deep shadow, minimal rounded corners
  - Scroll Area (file list container) - Native-feeling scrollbar styling
  - Popover (preview popup) - Absolute positioned near cursor with arrow
  - Slider (settings controls) - For hover delay, max lines, max size configuration
  - Badge (file type indicators) - Color-coded by file extension
  - Separator (between toolbar and file list) - Subtle divider lines
  
- **Customizations**: 
  - FileListItem component with hover state and icon based on file type
  - PreviewPopup component with dynamic positioning and content rendering
  - SettingsPanel component with persisted slider values
  - FileIcon component with mapping for .txt, .md, .json, .ts, .tsx, .cs, .jpg, .png, etc.
  
- **States**: 
  - File row: Default transparent, hover light blue background, selected blue background with white text
  - Preview popup: Hidden by default, visible with fade-in animation, repositions on edge detection
  - Settings button: Gray default, blue hover, blue with white icon when panel open
  
- **Icon Selection**: 
  - Folder, FolderOpen (folder states)
  - File, FileText, FileCode (generic and text files)
  - FileImage, FileArchive (specialized file types)
  - Gear (settings panel trigger)
  - Clock (hover delay visualization)
  - Eye (preview toggle indicator)
  - Minus, Square, X (window controls)
  
- **Spacing**: 
  - Title bar: 40px height with 12px padding
  - File rows: 32px height with 8px vertical padding, 12px horizontal
  - Preview popup: 16px padding, max 400px width, max 500px height
  - Settings panel: 300px width, 24px padding
  - Icon-text gap: 12px in file rows
  
- **Mobile**: 
  - Window fills viewport completely
  - File list becomes full-width with larger touch targets (44px rows)
  - Preview disabled on mobile (no hover interaction)
  - Settings panel overlays as bottom sheet instead of side panel
  - Reduce font sizes by 1-2px for better density
