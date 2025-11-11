import { useEffect } from 'react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { MarkdownShortcutPlugin } from '@lexical/react/LexicalMarkdownShortcutPlugin';
import { TRANSFORMERS } from '@lexical/markdown';
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { ListNode, ListItemNode } from '@lexical/list';
import { CodeNode } from '@lexical/code';
import { LinkNode } from '@lexical/link';
import { EditorState } from 'lexical';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $convertToMarkdownString, $convertFromMarkdownString } from '@lexical/markdown';

interface LexicalMarkdownEditorProps {
  initialContent?: string;
  onChange?: (markdown: string) => void;
  placeholder?: string;
  minHeight?: string;
}

// Plugin to load initial markdown content
function InitialContentPlugin({ content }: { content: string }) {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    if (content) {
      editor.update(() => {
        $convertFromMarkdownString(content, TRANSFORMERS);
      });
    }
  }, [editor, content]);

  return null;
}

// Plugin to convert to markdown on change
function MarkdownExportPlugin({ onChange }: { onChange?: (markdown: string) => void }) {
  const handleChange = (editorState: EditorState) => {
    editorState.read(() => {
      const markdown = $convertToMarkdownString(TRANSFORMERS);
      onChange?.(markdown);
    });
  };

  return <OnChangePlugin onChange={handleChange} />;
}

export default function LexicalMarkdownEditor({
  initialContent = '',
  onChange,
  placeholder = 'Enter text...',
  minHeight = '200px',
}: LexicalMarkdownEditorProps) {
  const editorConfig = {
    namespace: 'MarkdownEditor',
    theme: {
      paragraph: 'mb-2',
      heading: {
        h1: 'text-2xl font-bold mb-3 mt-4',
        h2: 'text-xl font-bold mb-2 mt-3',
        h3: 'text-lg font-semibold mb-2 mt-2',
      },
      list: {
        ul: 'list-disc pl-6 mb-2',
        ol: 'list-decimal pl-6 mb-2',
        listitem: 'mb-1',
      },
      text: {
        bold: 'font-bold',
        italic: 'italic',
        underline: 'underline',
        strikethrough: 'line-through',
        code: 'px-1 py-0.5 rounded-sm font-mono text-sm bg-muted',
      },
      link: 'text-primary underline hover:no-underline',
      code: 'block p-3 rounded-sm font-mono text-sm mb-2 bg-muted overflow-x-auto',
    },
    nodes: [
      HeadingNode,
      QuoteNode,
      ListNode,
      ListItemNode,
      CodeNode,
      LinkNode,
    ],
    onError: (error: Error) => {
      console.error('Lexical error:', error);
    },
  };

  return (
    <LexicalComposer initialConfig={editorConfig}>
      <div className="relative border rounded-md">
        <RichTextPlugin
          contentEditable={
            <ContentEditable
              className="outline-none p-4 font-mono text-sm"
              style={{ minHeight }}
            />
          }
          placeholder={
            <div
              className="absolute top-4 left-4 pointer-events-none select-none text-muted-foreground opacity-50"
            >
              {placeholder}
            </div>
          }
          ErrorBoundary={() => <div>Error loading editor</div>}
        />
        <HistoryPlugin />
        <MarkdownShortcutPlugin transformers={TRANSFORMERS} />
        <InitialContentPlugin content={initialContent} />
        <MarkdownExportPlugin onChange={onChange} />
      </div>
    </LexicalComposer>
  );
}
