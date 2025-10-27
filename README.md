# Medium Editor

A clean, minimalist rich text editor inspired by Medium's writing experience, built with React and Tailwind CSS.

## Features

- **Rich Text Formatting**: Bold, italic, headings (H1, H2, H3), bullet lists, numbered lists, blockquotes
- **Media Support**: Insert images and links with custom dialogs
- **Dividers**: Add horizontal rules to separate content sections
- **Markdown Export**: Download your content as a properly formatted Markdown (.md) file
- **Clean UI**: Medium-inspired interface with active formatting indicators
- **Keyboard Shortcuts**: Common shortcuts like Ctrl+B for bold, Ctrl+I for italic

## Project Structure

```
medium-editor-project/
├── src/
│   ├── components/
│   │   ├── Editor.jsx          # Main editor component
│   │   ├── Toolbar.jsx         # Formatting toolbar
│   │   ├── ImageDialog.jsx     # Image insertion dialog
│   │   └── LinkDialog.jsx      # Link insertion dialog
│   ├── utils/
│   │   └── markdown.js         # Markdown conversion utilities
│   ├── styles/
│   │   ├── index.css           # Global styles with Tailwind
│   │   └── editor.css          # Editor-specific styles
│   ├── App.jsx                 # Root app component
│   └── main.jsx                # App entry point
├── index.html                   # HTML entry point
├── package.json                 # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── postcss.config.js           # PostCSS configuration

```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Usage

1. Type your title in the large input field at the top
2. Write your content in the editor area below
3. Use the toolbar to format your text:
   - **Bold** and *Italic* buttons
   - **H1**, **H2**, **H3** heading buttons (click again to remove)
   - **Bullet list** and **numbered list** buttons
   - **Quote** button (press Enter to exit quote)
   - **Link** button (opens dialog for URL and text)
   - **Image** button (opens dialog for image URL)
   - **Divider** button (inserts horizontal rule)
4. Click "Download MD" to export your content as a Markdown file

## Technologies

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **ContentEditable API** - Rich text editing

## Features Detail

### Formatting
- Active formatting buttons are highlighted when your cursor is in formatted text
- Bold and italic are disabled when inside headings or blockquotes (as these already have default styling)
- Headings can be toggled on/off by clicking the same heading button again

### Blockquotes
- Press Enter inside a blockquote to exit and continue writing in normal text
- Clicking the quote button when already in a quote removes the quote formatting

### Lists
- Both bullet and numbered lists display proper markers
- Lists maintain proper indentation and spacing

### Images & Links
- Custom dialogs replace system prompts for better UX
- Link text is pre-filled with selected text if available
- Images automatically add space below for continued typing

## License

MIT
