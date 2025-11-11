import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { mockReviewStages } from '@/lib/mock-data';

export default function ReviewPipeline() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Review Pipeline</CardTitle>
            <CardDescription>
              Configure the review workflow stages and duration
            </CardDescription>
          </div>
          <Button>+ Add Stage</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 px-4 py-3 bg-muted rounded-lg">
            <span className="font-medium">Author</span>
          </div>

          {mockReviewStages
            .sort((a, b) => a.order - b.order)
            .map((stage) => (
              <div key={stage.id} className="flex items-center gap-4">
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
                <div className="flex items-center gap-2 px-4 py-3 bg-card border rounded-lg">
                  <div>
                    <div className="font-medium">{stage.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {stage.duration}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
