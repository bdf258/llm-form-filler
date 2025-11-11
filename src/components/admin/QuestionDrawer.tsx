import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import QuestionEditor from './QuestionEditor';
import { Question } from '@/lib/types';

interface QuestionDrawerProps {
  question: Question | null;
  open: boolean;
  onClose: () => void;
  onSave: (question: Question) => void;
}

export default function QuestionDrawer({
  question,
  open,
  onClose,
  onSave,
}: QuestionDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-3xl">
        <SheetHeader>
          <SheetTitle>
            {question ? `Edit Question ${question.id}` : 'New Question'}
          </SheetTitle>
          <SheetDescription>
            {question
              ? 'Update the question details below'
              : 'Create a new question for the questionnaire'}
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-120px)] pr-4 mt-6">
          <QuestionEditor
            question={question}
            onSave={onSave}
            onCancel={onClose}
          />
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
