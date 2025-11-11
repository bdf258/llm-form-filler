# Plan 1: React App Setup with Tailwind and shadcn/ui

## Overview
Convert the vanilla HTML/JS prototype into a modern React application using Vite, Tailwind CSS, and shadcn/ui components with the custom OKLCH theme.

## Current State
- Vanilla HTML/CSS/JavaScript prototype
- Two main views: user.html and admin.html
- No build tooling, npm, or React setup

## Target Architecture

### Tech Stack
- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite (fast, modern, excellent DX)
- **Styling**: Tailwind CSS 4.x with custom OKLCH theme
- **UI Components**: shadcn/ui
- **State Management**: React Context + useState/useReducer (for now)
- **Routing**: React Router v6

### Project Structure
```
llm-form-filler/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Main page (user view)
│   │   └── admin/
│   │       └── page.tsx         # Admin page
│   ├── components/
│   │   ├── ui/                  # shadcn components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── sidebar.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── sheet.tsx
│   │   │   ├── table.tsx
│   │   │   └── ...
│   │   ├── user/                # User view components
│   │   │   ├── QuestionForm.tsx
│   │   │   ├── MarkdownEditor.tsx
│   │   │   ├── AIChatSidebar.tsx
│   │   │   ├── ElementsBar.tsx
│   │   │   ├── ReviewComments.tsx
│   │   │   └── ProgressBar.tsx
│   │   └── admin/               # Admin view components
│   │       ├── QuestionBank.tsx
│   │       ├── ContextSources.tsx
│   │       └── ReviewPipeline.tsx
│   ├── lib/
│   │   ├── utils.ts             # cn() utility
│   │   └── types.ts             # TypeScript types
│   ├── styles/
│   │   └── globals.css          # Global styles + theme
│   └── main.tsx                 # Entry point
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── components.json              # shadcn config
└── postcss.config.js
```

## Implementation Steps

### Step 1: Initialize React + Vite Project
```bash
npm create vite@latest . -- --template react-ts
npm install
```

### Step 2: Install Tailwind CSS
```bash
npm install -D tailwindcss@next postcss autoprefixer
npx tailwindcss init -p
```

Configure `tailwind.config.ts`:
```ts
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        // ... other color mappings
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
```

### Step 3: Apply Custom Theme
Create `src/styles/globals.css` with the provided OKLCH theme variables.

### Step 4: Initialize shadcn/ui
```bash
npx shadcn@latest init
```

Answer prompts:
- TypeScript: Yes
- Style: New York or Default
- Base color: Custom (we'll use our theme)
- Global CSS: src/styles/globals.css
- CSS variables: Yes
- Tailwind config: tailwind.config.ts
- Components: src/components
- Utils: src/lib/utils.ts
- React Server Components: No

### Step 5: Initialize shadcn MCP Client
```bash
npx shadcn@latest mcp init --client claude
```

This will set up the MCP integration for Claude to manage shadcn components.

### Step 6: Install Required shadcn Components
```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add sidebar
npx shadcn@latest add tabs
npx shadcn@latest add sheet
npx shadcn@latest add table
npx shadcn@latest add badge
npx shadcn@latest add input
npx shadcn@latest add textarea
npx shadcn@latest add select
npx shadcn@latest add scroll-area
npx shadcn@latest add separator
```

### Step 7: Create Component Structure

#### User View Components

**QuestionForm.tsx**: Main question display and navigation
- Show current question with title, prompt
- Previous/Next navigation
- Progress indicator
- Save timestamp

**MarkdownEditor.tsx**: Rich text editor (will be replaced with Lexical later)
- Textarea for now
- Live preview
- Auto-save functionality

**AIChatSidebar.tsx**: Collapsible AI assistant
- Use shadcn Sidebar component
- Collapsible state
- Chat history
- Message input
- Action buttons (Generate outline, Summarize sources)

**ElementsBar.tsx**: Collapsible elements/context panel
- Use shadcn Sidebar component
- Display suggested sources
- Show outline sections
- Collapsible state

**ReviewComments.tsx**: Display reviewer feedback
- Comment cards
- Author info
- Response section

#### Admin View Components

**QuestionBank.tsx**: Question management
- List of questions
- Add/Edit/Duplicate actions
- Category filters

**ContextSources.tsx**: Source configuration
- List of data sources
- Add/Edit sources

**ReviewPipeline.tsx**: Review workflow
- Pipeline stages
- Duration settings

### Step 8: Set Up Routing
Install React Router:
```bash
npm install react-router-dom
```

Create routes:
- `/` - User view
- `/admin` - Admin view

### Step 9: Implement Collapsible Sidebars

Use shadcn Sidebar component with:
- Collapsible state management
- Persistent state (localStorage)
- Toggle buttons
- Smooth animations

For mobile: Use Sheet component for drawer-style sidebars

## shadcn Components Used

### Primary Components
1. **Sidebar** - For ElementsBar and AIChatSidebar
2. **Card** - For question display, review comments
3. **Button** - For all actions
4. **Badge** - For tags, categories
5. **Tabs** - For admin sections
6. **Table** - For question bank
7. **Sheet** - For mobile drawers
8. **Input/Textarea** - For forms
9. **Select** - For dropdowns
10. **ScrollArea** - For scrollable content
11. **Separator** - For visual dividers

## Theme Implementation

### OKLCH Color Integration
- Use CSS custom properties for all colors
- Support light/dark mode toggle
- Apply monospace fonts (Courier New/Source Code Pro)
- Use minimal border radius (0.125rem)
- Apply custom shadow values

### Font Loading
Update index.html or use next/font for:
- Courier New (light mode)
- Source Code Pro (dark mode)

## Type Definitions

Create `src/lib/types.ts`:
```typescript
export interface Question {
  id: string;
  title: string;
  prompt: string;
  tags: string[];
  suggestedSources: string[];
  outlineSections: string[];
  category: string;
}

export interface Answer {
  questionId: string;
  content: string;
  lastSaved: Date;
}

export interface ReviewComment {
  id: string;
  author: string;
  role: string;
  timestamp: Date;
  content: string;
  responses?: ReviewComment[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ContextSource {
  id: string;
  name: string;
  type: 'API' | 'Connector' | 'Search' | 'SQL';
  status: 'active' | 'inactive';
}
```

## Success Criteria
- [ ] Vite + React + TypeScript project initialized
- [ ] Tailwind CSS configured with custom OKLCH theme
- [ ] shadcn/ui initialized and MCP client active
- [ ] All required shadcn components installed
- [ ] User view components created and functional
- [ ] Admin view components created and functional
- [ ] Collapsible sidebars working (ElementsBar, AIChatSidebar)
- [ ] Routing between user and admin views
- [ ] Dark mode toggle working
- [ ] Application runs without errors

## Next Steps
After this phase is complete, proceed to:
1. Lexical editor integration (Plan 2)
2. Enhanced admin view with spreadsheet upload (Plan 3)
