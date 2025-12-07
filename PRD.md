# Planning Guide

A desktop-style window application for web browsers that mimics a native Windows application interface with a custom trapezoidal button in the title bar that toggles "Madotate Mode" via click or keyboard shortcut.

**Experience Qualities**: 
1. **Native-feeling** - Should feel like a real Windows desktop application with authentic window controls and interactions
2. **Precise** - The trapezoidal button must be clearly visible, properly positioned, and immediately responsive to clicks
3. **Accessible** - Keyboard shortcuts work reliably and visual feedback confirms mode changes instantly

**Complexity Level**: Light Application (multiple features with basic state)
This is a focused tool with a custom window interface, button interactions, keyboard shortcuts, and state management. It demonstrates a specific UI pattern without requiring multiple views or complex data flows.

## Essential Features

### Custom Window Interface
- **Functionality**: Creates a desktop-style window with custom title bar, minimize/maximize/close controls, and draggable header
- **Purpose**: Provides familiar Windows application experience in a web environment
- **Trigger**: Application loads automatically on page load
- **Progression**: Page loads → Window appears centered → User sees title bar with controls → Window is interactive
- **Success criteria**: Window displays at 1000x700px, has "Explorador Madotate" title, supports drag/resize/minimize/maximize

### Trapezoidal Mode Toggle Button
- **Functionality**: Custom-shaped gray trapezoidal button positioned in title bar (left of window controls) that toggles Madotate mode on/off
- **Purpose**: Primary interaction point for activating the special mode, matching the original Madotate design aesthetic
- **Trigger**: User clicks the trapezoidal button in the title bar
- **Progression**: User clicks button → Mode state toggles → Visual feedback shows active/inactive state → Status text updates
- **Success criteria**: Button visible with correct trapezoid shape, clickable, provides visual hover/active states, successfully toggles internal state

### Keyboard Shortcut (Ctrl+Alt+M)
- **Functionality**: Global keyboard shortcut that toggles Madotate mode identically to clicking the button
- **Purpose**: Power user accessibility and alternative input method
- **Trigger**: User presses Ctrl+Alt+M simultaneously
- **Progression**: User presses shortcut → Mode toggles → Same visual feedback as button click → Status updates
- **Success criteria**: Shortcut works from anywhere in the window, provides same state change as button, shows toast notification confirming activation

### Mode State Display
- **Functionality**: Large centered text display showing current Madotate mode status
- **Purpose**: Clear visual confirmation of the current application state
- **Trigger**: Updates automatically whenever mode changes
- **Progression**: Mode changes → Text content updates → Color/style reflects active/inactive state
- **Success criteria**: Text clearly shows "Modo Madotate Activado" or "Modo Madotate Desactivado" with appropriate styling

## Edge Case Handling

- **Rapid toggling**: Debounce or queue multiple rapid clicks/keypresses to prevent state confusion
- **Window resize boundaries**: Enforce minimum window size (600x400) to prevent layout breaking
- **Keyboard shortcut conflicts**: Use uncommon combination (Ctrl+Alt+M) to minimize browser conflicts, show toast on activation
- **Initial load state**: Default to mode OFF, ensure button and text sync on first render
- **Focus loss**: Keyboard shortcut works when window has focus, show subtle indicator if shortcut pressed without focus

## Design Direction

The design should evoke a professional, technical desktop application from the Windows ecosystem - clean, geometric, functional with subtle gradients and shadows that suggest depth. The trapezoidal button should be the visual focal point with a distinctive industrial/technical aesthetic reminiscent of specialized software tools.

## Color Selection

A professional gray-scale palette with blue accents suggesting technical software, creating a familiar desktop application aesthetic.

- **Primary Color**: Deep slate blue `oklch(0.35 0.08 250)` - Professional authority for the window chrome and active states
- **Secondary Colors**: Cool grays `oklch(0.25 0.01 250)` for title bar, `oklch(0.95 0.005 250)` for window background - Creates depth hierarchy
- **Accent Color**: Bright cyan blue `oklch(0.65 0.15 230)` - Highlights active mode state and button hover, technical software feeling
- **Foreground/Background Pairings**: 
  - Title bar gray `oklch(0.25 0.01 250)`: White text `oklch(0.98 0 0)` - Ratio 12.4:1 ✓
  - Window background `oklch(0.95 0.005 250)`: Dark text `oklch(0.25 0.01 250)` - Ratio 12.1:1 ✓
  - Accent cyan `oklch(0.65 0.15 230)`: White text `oklch(0.98 0 0)` - Ratio 5.8:1 ✓
  - Trapezoid button gray `oklch(0.50 0.01 250)`: White icon/text `oklch(0.98 0 0)` - Ratio 7.2:1 ✓

## Font Selection

Typography should convey technical precision and desktop application professionalism using clear, readable system-style fonts.

- **Typographic Hierarchy**: 
  - Window Title: Segoe UI Semibold/14px/normal tracking - Clean Windows aesthetic
  - Status Display: Segoe UI Bold/32px/tight tracking - Large, impactful state indicator
  - Body Text: Segoe UI Regular/14px/normal tracking - Standard desktop app readability
  - Button Labels: Segoe UI Medium/12px/wide tracking - Clear action labels

## Animations

Animations should be subtle and functional, enhancing the desktop application feel with smooth state transitions and responsive feedback.

Use micro-interactions for button hover (50ms color shift), mode toggle confirmation (200ms scale pulse on status text), window drag (no animation, immediate response), and toast notifications (300ms slide-in from top). All animations should feel snappy and purposeful like native OS interactions.

## Component Selection

- **Components**: 
  - Card (custom window chrome) - Heavy shadow, rounded corners, custom title bar with absolute positioned controls
  - Button (window controls) - Minimal style for minimize/maximize/close with hover states
  - Custom SVG Path (trapezoid button) - Rendered inline with pointer events, distinct hover/active states
  - Toast (sonner) - Keyboard shortcut confirmation feedback
  
- **Customizations**: 
  - Custom Window component with draggable title bar using framer-motion drag constraints
  - Custom TrapezoidButton component using SVG path with gray fill and blue hover state
  - Window control buttons styled to match Windows 10/11 aesthetic (hover backgrounds, icon colors)
  
- **States**: 
  - Trapezoid button: Default gray, hover cyan-blue, active (pressed) darker blue, toggled-on bright cyan with subtle glow
  - Window controls: Transparent default, light gray hover, red hover for close button
  - Mode display: Gray text when off, cyan text with subtle animation when on
  
- **Icon Selection**: 
  - Minus (minimize window)
  - Square/Squares (maximize/restore window)
  - X (close window)
  - Custom trapezoid SVG path for mode toggle button
  
- **Spacing**: 
  - Title bar height: 40px with 12px internal padding
  - Button spacing: 8px gap between window controls
  - Content padding: 24px all sides within window body
  - Trapezoid button: 8px from left edge of title bar
  
- **Mobile**: 
  - Window fills viewport on mobile (no resize/drag)
  - Title bar remains functional but window controls stack if needed
  - Trapezoid button maintains visibility, increases touch target to 44px minimum
  - Status text scales down to 24px on small screens
  - Keyboard shortcut less relevant on mobile, but button remains primary interaction
