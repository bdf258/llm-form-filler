import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Question } from '@/lib/types';
import { mockReviewComments } from '@/lib/mock-data';
import ReviewComments from './ReviewComments';

interface QuestionFormProps {
  question: Question;
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
}

export default function QuestionForm({
  question,
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
}: QuestionFormProps) {
  const [answer, setAnswer] = useState('');
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  // Auto-save simulation
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (answer) {
        setLastSaved(new Date());
      }
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [answer]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="text-2xl">{question.title}</CardTitle>
              <CardDescription className="text-base">{question.prompt}</CardDescription>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">{question.category}</Badge>
                {question.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium">Your Answer</h3>
            <div className="flex gap-2 items-center">
              {lastSaved && (
                <span className="text-xs text-muted-foreground">
                  Saved {lastSaved.toLocaleTimeString()}
                </span>
              )}
              <Button
                variant={showPreview ? 'default' : 'outline'}
                size="sm"
                onClick={() => setShowPreview(!showPreview)}
              >
                {showPreview ? 'Edit' : 'Preview'}
              </Button>
            </div>
          </div>

          {showPreview ? (
            <Card className="p-4 bg-muted/50">
              <div className="prose prose-sm max-w-none">
                {answer || 'No content to preview'}
              </div>
            </Card>
          ) : (
            <Textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Start typing your answer here... Markdown is supported."
              className="min-h-[300px] font-mono text-sm"
            />
          )}

          <div className="flex gap-2 justify-between">
            <Button
              variant="outline"
              onClick={onPrevious}
              disabled={!hasPrevious}
            >
              ← Previous
            </Button>
            <Button
              onClick={onNext}
              disabled={!hasNext}
            >
              Next →
            </Button>
          </div>
        </CardContent>
      </Card>

      <ReviewComments comments={mockReviewComments} />
    </div>
  );
}
