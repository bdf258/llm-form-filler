import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import QuestionDashboard from '@/components/admin/QuestionDashboard';
import ContextSources from '@/components/admin/ContextSources';
import ReviewPipeline from '@/components/admin/ReviewPipeline';
import SpreadsheetUpload from '@/components/admin/SpreadsheetUpload';
import { Question } from '@/lib/types';
import { mockQuestions } from '@/lib/mock-data';

export default function AdminView() {
  const [questions, setQuestions] = useState<Question[]>(mockQuestions);

  const handleImport = (newQuestions: Question[]) => {
    setQuestions([...questions, ...newQuestions]);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Manage questions, sources, and review pipeline
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/">User View</Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <Tabs defaultValue="questions" className="space-y-6">
          <TabsList>
            <TabsTrigger value="questions">Questions</TabsTrigger>
            <TabsTrigger value="upload">Upload</TabsTrigger>
            <TabsTrigger value="sources">Context Sources</TabsTrigger>
            <TabsTrigger value="pipeline">Review Pipeline</TabsTrigger>
          </TabsList>

          <TabsContent value="questions">
            <QuestionDashboard questions={questions} />
          </TabsContent>

          <TabsContent value="upload">
            <SpreadsheetUpload onImport={handleImport} />
          </TabsContent>

          <TabsContent value="sources">
            <ContextSources />
          </TabsContent>

          <TabsContent value="pipeline">
            <ReviewPipeline />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
