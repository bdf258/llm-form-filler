import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { ReviewComment } from '@/lib/types';
import { useState } from 'react';

interface ReviewCommentsProps {
  comments: ReviewComment[];
}

export default function ReviewComments({ comments }: ReviewCommentsProps) {
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const handleReply = (commentId: string) => {
    if (replyTo === commentId) {
      // Submit reply
      console.log('Reply submitted:', replyText);
      setReplyTo(null);
      setReplyText('');
    } else {
      setReplyTo(commentId);
    }
  };

  if (comments.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Reviewer Comments ({comments.length})</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{comment.author}</span>
                  <Badge variant="outline" className="text-xs">
                    {comment.role}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {comment.timestamp.toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm">{comment.content}</p>

                {comment.responses && comment.responses.length > 0 && (
                  <div className="ml-6 mt-3 space-y-2 border-l-2 border-muted pl-4">
                    {comment.responses.map((response) => (
                      <div key={response.id} className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-xs">{response.author}</span>
                          <Badge variant="outline" className="text-xs">
                            {response.role}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {response.timestamp.toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm">{response.content}</p>
                      </div>
                    ))}
                  </div>
                )}

                {replyTo === comment.id && (
                  <div className="mt-2 space-y-2">
                    <Textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Type your response..."
                      className="text-sm"
                      rows={3}
                    />
                  </div>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleReply(comment.id)}
                >
                  {replyTo === comment.id ? 'Send Reply' : 'Reply'}
                </Button>
              </div>
            </div>

            {comments.indexOf(comment) < comments.length - 1 && <Separator />}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
