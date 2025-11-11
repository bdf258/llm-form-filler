import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import QuestionTable from './QuestionTable';
import QuestionDrawer from './QuestionDrawer';
import { Question } from '@/lib/types';

interface QuestionDashboardProps {
  questions: Question[];
}

export default function QuestionDashboard({ questions }: QuestionDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Group questions by section
  const sections = useMemo(() => {
    return questions.reduce((acc, q) => {
      if (!acc[q.section]) acc[q.section] = [];
      acc[q.section].push(q);
      return acc;
    }, {} as Record<number, Question[]>);
  }, [questions]);

  const sectionNumbers = Object.keys(sections).map(Number).sort((a, b) => a - b);

  const handleEdit = (question: Question) => {
    setSelectedQuestion(question);
    setDrawerOpen(true);
  };

  const handleSave = (question: Question) => {
    console.log('Saving question:', question);
    setDrawerOpen(false);
  };

  const handleNewQuestion = () => {
    setSelectedQuestion(null);
    setDrawerOpen(true);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Question Bank</CardTitle>
              <CardDescription>
                Manage all questionnaire questions ({questions.length} total)
              </CardDescription>
            </div>
            <Button onClick={handleNewQuestion}>+ New Question</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <Input
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-md"
            />
          </div>

          {sectionNumbers.length > 0 ? (
            <Tabs defaultValue={sectionNumbers[0].toString()} className="space-y-4">
              <TabsList>
                {sectionNumbers.map((section) => (
                  <TabsTrigger key={section} value={section.toString()}>
                    Section {section}
                  </TabsTrigger>
                ))}
              </TabsList>

              {sectionNumbers.map((section) => (
                <TabsContent key={section} value={section.toString()}>
                  <QuestionTable
                    questions={sections[section].filter(
                      (q) =>
                        !searchQuery ||
                        q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        q.category.toLowerCase().includes(searchQuery.toLowerCase())
                    )}
                    onEdit={handleEdit}
                  />
                </TabsContent>
              ))}
            </Tabs>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No questions yet. Upload a spreadsheet or create a new question.
            </div>
          )}
        </CardContent>
      </Card>

      <QuestionDrawer
        question={selectedQuestion}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
