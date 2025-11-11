# Plan 2: Lexical Editor Integration

## Overview
Replace the basic markdown editor with Lexical, Meta's extensible text editor framework, styled with a minimalist theme matching our OKLCH color scheme.

## Current State (After Plan 1)
- React app with shadcn/ui components
- Basic textarea for markdown editing
- Custom OKLCH theme applied

## Lexical Overview

### What is Lexical?
- Extensible text editor framework by Meta
- Highly performant and accessible
- Plugin-based architecture
- Framework-agnostic core with React bindings
- Rich text editing with markdown support

### Key Features We'll Use
1. **Rich Text Editing**: Bold, italic, lists, headings
2. **Markdown Support**: Convert markdown to rich text and vice versa
3. **Toolbar**: Formatting controls
4. **Plugins**: History (undo/redo), auto-save, markdown shortcuts
5. **Custom Theming**: Match our minimalist OKLCH design

## Implementation Steps

### Step 1: Install Lexical Dependencies
```bash
npm install lexical @lexical/react @lexical/markdown @lexical/link @lexical/list @lexical/rich-text @lexical/selection @lexical/utils
```

### Step 2: Install Additional Plugins
```bash
npm install @lexical/code @lexical/history
```

### Step 3: Create Lexical Editor Component

**File**: `src/components/user/LexicalMarkdownEditor.tsx`

Structure:
```typescript
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { MarkdownShortcutPlugin } from '@lexical/react/LexicalMarkdownShortcutPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { AutoFocusPlugin } from '@lexical/react/LexicalAutoFocusPlugin';
import LexicalErrorBoundary from '@lexical/react/LexicalErrorBoundary';

// Custom nodes
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { ListNode, ListItemNode } from '@lexical/list';
import { CodeNode } from '@lexical/code';
import { LinkNode } from '@lexical/link';
```

### Step 4: Define Minimal Theme

**Theme Configuration**:
```typescript
const editorTheme = {
  // Root styles
  root: 'editor-root',

  // Paragraph
  paragraph: 'editor-paragraph',

  // Headings
  heading: {
    h1: 'editor-heading-h1',
    h2: 'editor-heading-h2',
    h3: 'editor-heading-h3',
    h4: 'editor-heading-h4',
    h5: 'editor-heading-h5',
    h6: 'editor-heading-h6',
  },

  // Lists
  list: {
    ul: 'editor-list-ul',
    ol: 'editor-list-ol',
    listitem: 'editor-listitem',
    nested: {
      listitem: 'editor-nested-listitem',
    },
  },

  // Text formatting
  text: {
    bold: 'editor-text-bold',
    italic: 'editor-text-italic',
    underline: 'editor-text-underline',
    strikethrough: 'editor-text-strikethrough',
    code: 'editor-text-code',
  },

  // Links
  link: 'editor-link',

  // Code blocks
  code: 'editor-code',
  codeHighlight: {
    atrule: 'editor-tokenAttr',
    attr: 'editor-tokenAttr',
    boolean: 'editor-tokenProperty',
    builtin: 'editor-tokenSelector',
    cdata: 'editor-tokenComment',
    char: 'editor-tokenSelector',
    class: 'editor-tokenFunction',
    'class-name': 'editor-tokenFunction',
    comment: 'editor-tokenComment',
    constant: 'editor-tokenProperty',
    deleted: 'editor-tokenProperty',
    doctype: 'editor-tokenComment',
    entity: 'editor-tokenOperator',
    function: 'editor-tokenFunction',
    important: 'editor-tokenVariable',
    inserted: 'editor-tokenSelector',
    keyword: 'editor-tokenAttr',
    namespace: 'editor-tokenVariable',
    number: 'editor-tokenProperty',
    operator: 'editor-tokenOperator',
    prolog: 'editor-tokenComment',
    property: 'editor-tokenProperty',
    punctuation: 'editor-tokenPunctuation',
    regex: 'editor-tokenVariable',
    selector: 'editor-tokenSelector',
    string: 'editor-tokenSelector',
    symbol: 'editor-tokenProperty',
    tag: 'editor-tokenProperty',
    url: 'editor-tokenOperator',
    variable: 'editor-tokenVariable',
  },
};
```

### Step 5: Create Minimalist Editor Styles

**File**: `src/styles/lexical-editor.css`

```css
/* Editor root */
.editor-root {
  @apply border-none outline-none;
  font-family: var(--font-mono);
  color: hsl(var(--foreground));
}

.editor-paragraph {
  @apply mb-2;
}

/* Headings - minimal style */
.editor-heading-h1 {
  @apply text-2xl font-bold mb-3 mt-4;
  color: hsl(var(--foreground));
}

.editor-heading-h2 {
  @apply text-xl font-bold mb-2 mt-3;
  color: hsl(var(--foreground));
}

.editor-heading-h3 {
  @apply text-lg font-semibold mb-2 mt-2;
  color: hsl(var(--muted-foreground));
}

/* Lists - minimal bullets */
.editor-list-ul {
  @apply list-disc pl-6 mb-2;
}

.editor-list-ol {
  @apply list-decimal pl-6 mb-2;
}

.editor-listitem {
  @apply mb-1;
}

/* Text formatting */
.editor-text-bold {
  @apply font-bold;
}

.editor-text-italic {
  @apply italic;
}

.editor-text-underline {
  @apply underline;
}

.editor-text-strikethrough {
  @apply line-through;
}

.editor-text-code {
  @apply px-1 py-0.5 rounded-sm font-mono text-sm;
  background-color: hsl(var(--muted));
  color: hsl(var(--muted-foreground));
}

/* Links */
.editor-link {
  @apply underline;
  color: hsl(var(--primary));
}

.editor-link:hover {
  @apply no-underline;
}

/* Code blocks */
.editor-code {
  @apply block p-3 rounded-sm font-mono text-sm mb-2 overflow-x-auto;
  background-color: hsl(var(--muted));
  color: hsl(var(--muted-foreground));
}

/* ContentEditable container */
.editor-container {
  @apply relative;
  min-height: 300px;
}

.editor-input {
  @apply w-full h-full p-4 outline-none;
  resize: none;
}

/* Placeholder */
.editor-placeholder {
  @apply absolute top-4 left-4 pointer-events-none select-none;
  color: hsl(var(--muted-foreground));
  opacity: 0.5;
}

/* Focus state */
.editor-root:focus-within {
  @apply outline-none;
}
```

### Step 6: Create Toolbar Component

**File**: `src/components/user/LexicalToolbar.tsx`

Minimal toolbar with:
- Format buttons: Bold, Italic, Strikethrough
- Heading dropdown: H1, H2, H3, Paragraph
- List buttons: Bullet list, Numbered list
- Link button
- Undo/Redo

Use shadcn Button and Select components styled to match theme.

### Step 7: Implement Auto-Save Plugin

Create custom plugin to save editor state periodically:

```typescript
const AutoSavePlugin = ({ onSave, delay = 2000 }) => {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    return editor.registerUpdateListener(({ editorState }) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        editorState.read(() => {
          const markdown = $convertToMarkdownString(TRANSFORMERS);
          onSave(markdown);
        });
      }, delay);
    });
  }, [editor, onSave, delay]);

  return null;
};
```

### Step 8: Markdown Conversion

Implement bidirectional conversion:

**Import markdown**:
```typescript
import { $convertFromMarkdownString } from '@lexical/markdown';

// On component mount
useEffect(() => {
  editor.update(() => {
    $convertFromMarkdownString(initialMarkdown, TRANSFORMERS);
  });
}, [editor]);
```

**Export markdown**:
```typescript
import { $convertToMarkdownString } from '@lexical/markdown';

editor.getEditorState().read(() => {
  const markdown = $convertToMarkdownString(TRANSFORMERS);
  // Save or display markdown
});
```

### Step 9: Integration Points

#### User View - Main Editor
Replace `MarkdownEditor` component with `LexicalMarkdownEditor` in the question form.

#### Admin View - Question Editor (Drawer)
Use `LexicalMarkdownEditor` in the Sheet/Drawer component for editing question details.

### Step 10: Markdown Transformers

Configure transformers for common markdown elements:

```typescript
import {
  TRANSFORMERS,
  ELEMENT_TRANSFORMERS,
  TEXT_FORMAT_TRANSFORMERS,
  TEXT_MATCH_TRANSFORMERS,
} from '@lexical/markdown';

// Use default transformers or create custom ones
const editorTransformers = [
  ...ELEMENT_TRANSFORMERS,
  ...TEXT_FORMAT_TRANSFORMERS,
  ...TEXT_MATCH_TRANSFORMERS,
];
```

## Component Architecture

### LexicalMarkdownEditor Component

**Props**:
```typescript
interface LexicalMarkdownEditorProps {
  initialContent?: string;
  onChange?: (markdown: string) => void;
  placeholder?: string;
  className?: string;
  showToolbar?: boolean;
  autoFocus?: boolean;
  minHeight?: string;
}
```

**Features**:
- Initial markdown content loading
- Live markdown export on change
- Auto-save with debounce
- Keyboard shortcuts (Ctrl+B, Ctrl+I, etc.)
- Markdown syntax shortcuts (##, -, *, etc.)
- Undo/Redo history
- Placeholder text
- Customizable via props

### Toolbar Component

Minimal floating or fixed toolbar with:
- Format toggle buttons
- Heading selector
- List buttons
- Insert link button
- Clear formatting button
- All using shadcn Button components

## Theming Details

### Colors from OKLCH Theme
```css
/* Editor specific overrides */
.lexical-editor {
  --editor-bg: var(--background);
  --editor-text: var(--foreground);
  --editor-code-bg: var(--muted);
  --editor-code-text: var(--muted-foreground);
  --editor-link: var(--primary);
  --editor-selection: var(--accent);
  --editor-border: var(--border);
}

.dark .lexical-editor {
  /* Dark mode inherits from theme */
}
```

### Typography
- Use monospace fonts: Courier New (light) / Source Code Pro (dark)
- Minimal text decoration
- Subtle hierarchy
- Consistent spacing using `--spacing` variable

### Interaction States
- No heavy borders or shadows
- Subtle hover states
- Focus: minimal ring using `--ring` color
- Selection: use `--accent` with low opacity

## Advanced Features (Optional)

### Plugins to Consider
1. **Mention Plugin**: @mention support for collaborators
2. **Hashtag Plugin**: #tag support for categorization
3. **Character Count**: Track word/character count
4. **Table Plugin**: Insert tables if needed
5. **Image Plugin**: Insert images (for admin use)

### Collaborative Editing
- Lexical supports Yjs for real-time collaboration
- Consider for future enhancement

## Testing Checklist
- [ ] Editor initializes with markdown content
- [ ] Toolbar buttons work (bold, italic, etc.)
- [ ] Keyboard shortcuts functional
- [ ] Markdown shortcuts work (## for heading, etc.)
- [ ] Auto-save triggers after typing stops
- [ ] Export to markdown preserves formatting
- [ ] Undo/Redo history works
- [ ] Theme matches OKLCH colors
- [ ] Dark mode styling correct
- [ ] Copy/paste works correctly
- [ ] Links are clickable
- [ ] Lists indent/outdent properly
- [ ] Code blocks formatted correctly

## Success Criteria
- [ ] Lexical editor installed and configured
- [ ] Minimal theme applied matching OKLCH design
- [ ] Toolbar component created with shadcn buttons
- [ ] Markdown import/export working
- [ ] Auto-save plugin implemented
- [ ] Editor integrated into user view
- [ ] Editor integrated into admin drawer
- [ ] All markdown features functional
- [ ] Performance is smooth and responsive
- [ ] Mobile experience is good

## Documentation References
- Lexical Getting Started: https://lexical.dev/docs/getting-started/quick-start
- Lexical Theming: https://lexical.dev/docs/getting-started/theming
- Lexical React: https://lexical.dev/docs/react/reference
- Markdown Plugin: https://lexical.dev/docs/react/plugins#lexicalmarkdown

## Next Steps
After Lexical integration, proceed to Plan 3: Enhanced Admin View with Spreadsheet Upload.
