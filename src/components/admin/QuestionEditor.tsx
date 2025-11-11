import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Question } from '@/lib/types';
import LexicalMarkdownEditor from './LexicalMarkdownEditor';
import TagInput from './TagInput';

interface QuestionEditorProps {
  question: Question | null;
  onSave: (question: Question) => void;
  onCancel: () => void;
}

const categories = [
  'AI governance',
  'Data & Privacy',
  'Operations',
  'Risk',
  'Deployment',
];

const getDefaultQuestion = (): Question => ({
  id: '1.1',
  section: 1,
  number: 1,
  title: '',
  prompt: '',
  tags: [],
  category: categories[0],
  suggestedSources: [],
  outlineSections: [],
});

export default function QuestionEditor({
  question,
  onSave,
  onCancel,
}: QuestionEditorProps) {
  const [formData, setFormData] = useState<Question>(
    question || getDefaultQuestion()
  );

  useEffect(() => {
    if (question) {
      setFormData(question);
    }
  }, [question]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: `${formData.section}.${formData.number}`,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="section">Section</Label>
          <Input
            id="section"
            type="number"
            min="1"
            value={formData.section}
            onChange={(e) =>
              setFormData({ ...formData, section: Number(e.target.value) })
            }
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="number">Number</Label>
          <Input
            id="number"
            type="number"
            min="1"
            value={formData.number}
            onChange={(e) =>
              setFormData({ ...formData, number: Number(e.target.value) })
            }
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select
          value={formData.category}
          onValueChange={(value) => setFormData({ ...formData, category: value })}
        >
          <SelectTrigger id="category">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tags">Tags</Label>
        <TagInput
          value={formData.tags}
          onChange={(tags) => setFormData({ ...formData, tags })}
          placeholder="Type tag and press Enter"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="prompt">Prompt (Markdown)</Label>
        <LexicalMarkdownEditor
          initialContent={formData.prompt}
          onChange={(content) => setFormData({ ...formData, prompt: content })}
          placeholder="Enter the question prompt using markdown..."
          minHeight="250px"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="sources">Suggested Sources</Label>
        <TagInput
          value={formData.suggestedSources}
          onChange={(sources) =>
            setFormData({ ...formData, suggestedSources: sources })
          }
          placeholder="Type source and press Enter"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="outline">Outline Sections</Label>
        <TagInput
          value={formData.outlineSections}
          onChange={(sections) =>
            setFormData({ ...formData, outlineSections: sections })
          }
          placeholder="Type section and press Enter"
        />
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save Question</Button>
      </div>
    </form>
  );
}
