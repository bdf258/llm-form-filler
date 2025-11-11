import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { SidebarProvider } from '@/components/ui/sidebar';
import QuestionForm from '@/components/user/QuestionForm';
import ElementsBar from '@/components/user/ElementsBar';
import AIChatSidebar from '@/components/user/AIChatSidebar';
import { mockQuestions } from '@/lib/mock-data';

export default function UserView() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const currentQuestion = mockQuestions[currentQuestionIndex];

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ElementsBar question={currentQuestion} />

        <main className="flex-1 flex flex-col">
          <header className="border-b bg-card">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
              <div>
                <h1 className="text-xl font-bold">AI Governance Questionnaire</h1>
                <p className="text-sm text-muted-foreground">
                  Question {currentQuestionIndex + 1} of {mockQuestions.length}
                </p>
              </div>
              <Button variant="outline" asChild>
                <Link to="/admin">Admin View</Link>
              </Button>
            </div>
          </header>

          <div className="flex-1 container mx-auto px-4 py-6">
            <QuestionForm
              question={currentQuestion}
              onPrevious={handlePrevious}
              onNext={handleNext}
              hasPrevious={currentQuestionIndex > 0}
              hasNext={currentQuestionIndex < mockQuestions.length - 1}
            />
          </div>
        </main>

        <AIChatSidebar />
      </div>
    </SidebarProvider>
  );
}
