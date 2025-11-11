# Plan 3: Enhanced Admin View with Spreadsheet Upload

## Overview
Create a comprehensive admin interface with spreadsheet upload, question extraction, dashboard with sectioned tabs, and markdown editor in a drawer.

## Current State (After Plans 1 & 2)
- React app with shadcn/ui components
- Lexical editor integrated with minimal theme
- Basic admin view components

## New Admin Features

### Feature 1: Spreadsheet Upload & Question Extraction
Allow admins to upload Excel/CSV files containing questions and automatically extract them into the question bank.

### Feature 2: Dashboard with Sectioned Questions
Display questions organized by section numbers (1.1, 1.2, 2.1, etc.) with each section in a separate tab.

### Feature 3: Question Table with Drawer Editor
Show questions in a table format, clicking a row opens a drawer with Lexical editor for editing question details.

## Implementation Steps

### Step 1: Install Required Dependencies

```bash
# Spreadsheet parsing
npm install xlsx

# File upload
npm install react-dropzone

# Additional shadcn components
npx shadcn@latest add dialog
npx shadcn@latest add drawer
npx shadcn@latest add dropdown-menu
npx shadcn@latest add toast
npx shadcn@latest add alert
```

### Step 2: Create Admin Folder Structure

```
src/
├── app/
│   └── admin/
│       ├── page.tsx              # Main admin dashboard
│       ├── layout.tsx            # Admin layout
│       └── upload/
│           └── page.tsx          # Upload page
├── components/
│   └── admin/
│       ├── SpreadsheetUpload.tsx      # Upload component
│       ├── QuestionDashboard.tsx      # Dashboard with tabs
│       ├── QuestionTable.tsx          # Table of questions
│       ├── QuestionDrawer.tsx         # Drawer with editor
│       ├── QuestionEditor.tsx         # Form + Lexical editor
│       ├── SectionTabs.tsx            # Section navigation
│       └── ExtractionPreview.tsx      # Preview before import
└── lib/
    ├── spreadsheet-parser.ts     # Parse Excel/CSV
    └── question-extractor.ts     # Extract questions from data
```

### Step 3: Spreadsheet Upload Component

**File**: `src/components/admin/SpreadsheetUpload.tsx`

**Features**:
- Drag-and-drop file upload using react-dropzone
- Support Excel (.xlsx, .xls) and CSV (.csv)
- File validation (size, type)
- Upload progress indicator
- Preview of detected questions before import
- Mapping columns to question fields

**Expected Spreadsheet Format**:
```
| Section | Number | Title | Prompt | Tags | Category | Suggested Sources | Outline |
|---------|--------|-------|--------|------|----------|------------------|---------|
| 1       | 1      | ...   | ...    | ...  | ...      | ...              | ...     |
| 1       | 2      | ...   | ...    | ...  | ...      | ...              | ...     |
| 2       | 1      | ...   | ...    | ...  | ...      | ...              | ...     |
```

**Component Structure**:
```typescript
interface SpreadsheetUploadProps {
  onImport: (questions: Question[]) => void;
}

const SpreadsheetUpload = ({ onImport }: SpreadsheetUploadProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<Question[]>([]);
  const [mapping, setMapping] = useState<ColumnMapping>({});

  // Dropzone for file upload
  // Parse file using xlsx library
  // Preview extracted questions
  // Confirm and import
};
```

### Step 4: Spreadsheet Parser

**File**: `src/lib/spreadsheet-parser.ts`

```typescript
import * as XLSX from 'xlsx';

export interface SpreadsheetData {
  headers: string[];
  rows: any[][];
}

export const parseSpreadsheet = async (file: File): Promise<SpreadsheetData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });

        // Get first sheet
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];

        // Convert to JSON
        const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });

        const headers = jsonData[0] as string[];
        const rows = jsonData.slice(1) as any[][];

        resolve({ headers, rows });
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => reject(reader.error);
    reader.readAsBinaryString(file);
  });
};

export const parseCSV = async (file: File): Promise<SpreadsheetData> => {
  // Similar implementation for CSV
};
```

### Step 5: Question Extractor

**File**: `src/lib/question-extractor.ts`

```typescript
import { Question } from './types';

export interface ColumnMapping {
  section?: number;
  number?: number;
  title?: number;
  prompt?: number;
  tags?: number;
  category?: number;
  suggestedSources?: number;
  outline?: number;
}

export const extractQuestions = (
  data: SpreadsheetData,
  mapping: ColumnMapping
): Question[] => {
  return data.rows.map((row, index) => {
    const section = mapping.section !== undefined ? row[mapping.section] : 1;
    const number = mapping.number !== undefined ? row[mapping.number] : index + 1;

    return {
      id: `${section}.${number}`,
      section,
      number,
      title: mapping.title !== undefined ? row[mapping.title] : '',
      prompt: mapping.prompt !== undefined ? row[mapping.prompt] : '',
      tags: mapping.tags !== undefined
        ? row[mapping.tags]?.split(',').map(t => t.trim())
        : [],
      category: mapping.category !== undefined ? row[mapping.category] : '',
      suggestedSources: mapping.suggestedSources !== undefined
        ? row[mapping.suggestedSources]?.split(',').map(s => s.trim())
        : [],
      outlineSections: mapping.outline !== undefined
        ? row[mapping.outline]?.split(',').map(o => o.trim())
        : [],
    };
  });
};
```

### Step 6: Question Dashboard Component

**File**: `src/components/admin/QuestionDashboard.tsx`

**Features**:
- Organize questions by section
- Tab navigation for each section
- Search and filter questions
- Add new question button
- Bulk actions (delete, duplicate, export)

**Structure**:
```typescript
const QuestionDashboard = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedSection, setSelectedSection] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');

  // Group questions by section
  const sections = useMemo(() => {
    return questions.reduce((acc, q) => {
      if (!acc[q.section]) acc[q.section] = [];
      acc[q.section].push(q);
      return acc;
    }, {} as Record<number, Question[]>);
  }, [questions]);

  return (
    <div>
      <SectionTabs
        sections={Object.keys(sections).map(Number)}
        selected={selectedSection}
        onSelect={setSelectedSection}
      />

      <QuestionTable
        questions={sections[selectedSection] || []}
        onEdit={handleEdit}
      />
    </div>
  );
};
```

### Step 7: Section Tabs Component

**File**: `src/components/admin/SectionTabs.tsx`

Use shadcn Tabs component with section numbers as tab labels.

```typescript
interface SectionTabsProps {
  sections: number[];
  selected: number;
  onSelect: (section: number) => void;
}

const SectionTabs = ({ sections, selected, onSelect }: SectionTabsProps) => {
  return (
    <Tabs value={selected.toString()} onValueChange={(v) => onSelect(Number(v))}>
      <TabsList>
        {sections.map(section => (
          <TabsTrigger key={section} value={section.toString()}>
            Section {section}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
```

### Step 8: Question Table Component

**File**: `src/components/admin/QuestionTable.tsx`

Use shadcn Table component with:
- Question number (e.g., 1.1, 1.2)
- Title
- Category badge
- Tags
- Actions column (edit, duplicate, delete)
- Row click opens drawer

```typescript
interface QuestionTableProps {
  questions: Question[];
  onEdit: (question: Question) => void;
}

const QuestionTable = ({ questions, onEdit }: QuestionTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-20">#</TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Tags</TableHead>
          <TableHead className="w-24">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {questions.map(question => (
          <TableRow
            key={question.id}
            onClick={() => onEdit(question)}
            className="cursor-pointer hover:bg-muted/50"
          >
            <TableCell>{question.id}</TableCell>
            <TableCell>{question.title}</TableCell>
            <TableCell>
              <Badge variant="secondary">{question.category}</Badge>
            </TableCell>
            <TableCell>
              <div className="flex gap-1">
                {question.tags.map(tag => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">⋯</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => onEdit(question)}>
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDuplicate(question)}>
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDelete(question)}>
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
```

### Step 9: Question Drawer Component

**File**: `src/components/admin/QuestionDrawer.tsx`

Use shadcn Sheet (drawer) component that slides in from the right:

```typescript
interface QuestionDrawerProps {
  question: Question | null;
  open: boolean;
  onClose: () => void;
  onSave: (question: Question) => void;
}

const QuestionDrawer = ({ question, open, onClose, onSave }: QuestionDrawerProps) => {
  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-2xl">
        <SheetHeader>
          <SheetTitle>
            {question ? `Edit Question ${question.id}` : 'New Question'}
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="h-full py-6">
          <QuestionEditor
            question={question}
            onSave={onSave}
            onCancel={onClose}
          />
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};
```

### Step 10: Question Editor Component

**File**: `src/components/admin/QuestionEditor.tsx`

Form with:
- Section number input
- Question number input
- Title input
- Category select
- Tags input (multi-value)
- Suggested sources input (multi-value)
- Outline sections input (multi-value)
- **Lexical editor for prompt** (main content)
- Save/Cancel buttons

```typescript
interface QuestionEditorProps {
  question: Question | null;
  onSave: (question: Question) => void;
  onCancel: () => void;
}

const QuestionEditor = ({ question, onSave, onCancel }: QuestionEditorProps) => {
  const [formData, setFormData] = useState<Question>(
    question || getDefaultQuestion()
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Section</Label>
          <Input
            type="number"
            value={formData.section}
            onChange={(e) => setFormData({
              ...formData,
              section: Number(e.target.value)
            })}
          />
        </div>
        <div>
          <Label>Number</Label>
          <Input
            type="number"
            value={formData.number}
            onChange={(e) => setFormData({
              ...formData,
              number: Number(e.target.value)
            })}
          />
        </div>
      </div>

      <div>
        <Label>Title</Label>
        <Input
          value={formData.title}
          onChange={(e) => setFormData({
            ...formData,
            title: e.target.value
          })}
        />
      </div>

      <div>
        <Label>Category</Label>
        <Select
          value={formData.category}
          onValueChange={(value) => setFormData({
            ...formData,
            category: value
          })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="AI governance">AI governance</SelectItem>
            <SelectItem value="Data & Privacy">Data & Privacy</SelectItem>
            <SelectItem value="Operations">Operations</SelectItem>
            <SelectItem value="Risk">Risk</SelectItem>
            <SelectItem value="Deployment">Deployment</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Tags</Label>
        <TagInput
          value={formData.tags}
          onChange={(tags) => setFormData({ ...formData, tags })}
        />
      </div>

      <div>
        <Label>Prompt (Markdown)</Label>
        <div className="border rounded-md p-2">
          <LexicalMarkdownEditor
            initialContent={formData.prompt}
            onChange={(content) => setFormData({
              ...formData,
              prompt: content
            })}
            placeholder="Enter the question prompt..."
            minHeight="200px"
          />
        </div>
      </div>

      <div>
        <Label>Suggested Sources</Label>
        <TagInput
          value={formData.suggestedSources}
          onChange={(sources) => setFormData({
            ...formData,
            suggestedSources: sources
          })}
        />
      </div>

      <div>
        <Label>Outline Sections</Label>
        <TagInput
          value={formData.outlineSections}
          onChange={(sections) => setFormData({
            ...formData,
            outlineSections: sections
          })}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          Save Question
        </Button>
      </div>
    </form>
  );
};
```

### Step 11: Tag Input Component

Create a multi-value input for tags, sources, and outline sections:

**File**: `src/components/admin/TagInput.tsx`

```typescript
interface TagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
}

const TagInput = ({ value, onChange, placeholder }: TagInputProps) => {
  const [input, setInput] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && input.trim()) {
      e.preventDefault();
      onChange([...value, input.trim()]);
      setInput('');
    } else if (e.key === 'Backspace' && !input && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  };

  const removeTag = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-wrap gap-2 p-2 border rounded-md">
      {value.map((tag, index) => (
        <Badge key={index} variant="secondary" className="gap-1">
          {tag}
          <button
            type="button"
            onClick={() => removeTag(index)}
            className="ml-1 hover:text-destructive"
          >
            ×
          </button>
        </Badge>
      ))}
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder || 'Type and press Enter...'}
        className="flex-1 border-none shadow-none focus-visible:ring-0"
      />
    </div>
  );
};
```

### Step 12: Extraction Preview Component

**File**: `src/components/admin/ExtractionPreview.tsx`

Show preview of questions before importing:

```typescript
interface ExtractionPreviewProps {
  questions: Question[];
  onConfirm: () => void;
  onCancel: () => void;
}

const ExtractionPreview = ({ questions, onConfirm, onCancel }: ExtractionPreviewProps) => {
  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent className="max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Preview Extracted Questions</DialogTitle>
          <DialogDescription>
            Found {questions.length} questions. Review before importing.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-96">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {questions.map(q => (
                <TableRow key={q.id}>
                  <TableCell>{q.id}</TableCell>
                  <TableCell>{q.title}</TableCell>
                  <TableCell>{q.category}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>

        <DialogFooter>
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button onClick={onConfirm}>Import {questions.length} Questions</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
```

### Step 13: Admin Layout

**File**: `src/app/admin/layout.tsx`

Create admin-specific layout with:
- Navigation header
- Breadcrumbs
- Action buttons

```typescript
const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Manage questions, sources, and review pipeline
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href="/">User View</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
};
```

### Step 14: Admin Dashboard Page

**File**: `src/app/admin/page.tsx`

Main admin page with tabs:

```typescript
const AdminPage = () => {
  return (
    <Tabs defaultValue="questions">
      <TabsList>
        <TabsTrigger value="questions">Questions</TabsTrigger>
        <TabsTrigger value="sources">Context Sources</TabsTrigger>
        <TabsTrigger value="pipeline">Review Pipeline</TabsTrigger>
        <TabsTrigger value="upload">Upload</TabsTrigger>
      </TabsList>

      <TabsContent value="questions">
        <QuestionDashboard />
      </TabsContent>

      <TabsContent value="sources">
        <ContextSources />
      </TabsContent>

      <TabsContent value="pipeline">
        <ReviewPipeline />
      </TabsContent>

      <TabsContent value="upload">
        <SpreadsheetUpload onImport={handleImport} />
      </TabsContent>
    </Tabs>
  );
};
```

## Data Flow

### Upload Flow
1. User drops/selects spreadsheet file
2. Parse file using XLSX library
3. Auto-detect column mappings or let user map manually
4. Extract questions using question-extractor
5. Show preview dialog
6. User confirms import
7. Questions added to state/database
8. Navigate to Questions tab with new questions visible

### Edit Flow
1. User clicks question row in table
2. Drawer slides in from right
3. QuestionEditor loads with question data
4. Lexical editor shows prompt content
5. User edits fields
6. User clicks Save
7. Question updated in state/database
8. Drawer closes
9. Table refreshes

### Section Navigation
1. Questions grouped by section number
2. Each section gets a tab
3. Clicking tab shows questions for that section only
4. Search/filter works within current section

## State Management

For now, use React Context or simple state lifting. Structure:

```typescript
interface AdminState {
  questions: Question[];
  sources: ContextSource[];
  pipeline: ReviewStage[];
}

const AdminContext = createContext<{
  state: AdminState;
  addQuestions: (questions: Question[]) => void;
  updateQuestion: (question: Question) => void;
  deleteQuestion: (id: string) => void;
  // ... other actions
}>();
```

## Example Spreadsheet Template

Provide downloadable template:

```csv
Section,Number,Title,Prompt,Category,Tags,Suggested Sources,Outline
1,1,AI System Identification,Describe the AI systems or capabilities that this proposal will create or significantly modify.,AI governance,"AI systems, identification",GitHub|Knowledge base,System description|Capabilities|Objectives
1,2,Stakeholders,Who are the key stakeholders for this project?,Operations,"stakeholders, team",LinkedIn|Knowledge base,Internal stakeholders|External stakeholders
```

## Success Criteria
- [ ] Spreadsheet upload with drag-and-drop working
- [ ] Excel and CSV parsing functional
- [ ] Column mapping UI for custom spreadsheets
- [ ] Question extraction working correctly
- [ ] Preview dialog shows extracted questions
- [ ] Questions organized by section in tabs
- [ ] Each section tab shows correct questions
- [ ] Question table displays all fields
- [ ] Clicking row opens drawer from right
- [ ] Lexical editor in drawer working
- [ ] All question fields editable
- [ ] Tag input allows adding/removing tags
- [ ] Save updates question in list
- [ ] Delete removes question with confirmation
- [ ] Duplicate creates copy with new number
- [ ] Search/filter questions working
- [ ] Mobile responsive design
- [ ] Minimalist theme consistent throughout

## Testing Checklist
- [ ] Upload .xlsx file successfully
- [ ] Upload .csv file successfully
- [ ] Invalid file types rejected
- [ ] Large files handled properly
- [ ] Column auto-detection works
- [ ] Manual column mapping works
- [ ] Questions extracted correctly
- [ ] Section numbering correct (1.1, 1.2, 2.1, etc.)
- [ ] Tabs show correct sections
- [ ] Switching tabs works smoothly
- [ ] Table sortable by columns
- [ ] Row click opens drawer
- [ ] Drawer slides in/out smoothly
- [ ] Lexical editor loads markdown
- [ ] Editing and saving works
- [ ] Cancel discards changes
- [ ] Delete confirmation works
- [ ] Duplicate creates new question
- [ ] Tag input keyboard navigation
- [ ] Mobile drawer behavior
- [ ] Dark mode styling correct

## Future Enhancements
- [ ] Export questions to spreadsheet
- [ ] Bulk edit multiple questions
- [ ] Question templates
- [ ] Version history for questions
- [ ] Import/export JSON format
- [ ] Validation rules for questions
- [ ] Question dependencies
- [ ] Conditional logic (if Q1 = X, show Q2)

## Documentation References
- xlsx library: https://docs.sheetjs.com/
- react-dropzone: https://react-dropzone.js.org/
- shadcn Sheet: https://ui.shadcn.com/docs/components/sheet
- shadcn Table: https://ui.shadcn.com/docs/components/table
- shadcn Tabs: https://ui.shadcn.com/docs/components/tabs

## Integration with Existing Views
- Link from user view to admin (for admin users)
- Link from admin back to user view
- Shared question data structure
- Consistent theming across all views
