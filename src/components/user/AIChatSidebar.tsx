import { useState } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupContent,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { ChatMessage } from '@/lib/types';
import { mockChatMessages } from '@/lib/mock-data';

export default function AIChatSidebar() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInputValue('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm processing your request. In the actual application, this would generate a helpful response based on your question and available context.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const handleGenerateOutline = () => {
    const outlineMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'assistant',
      content: `I've generated an outline for this question based on the suggested sections. You can use this as a starting point for your answer.`,
      timestamp: new Date(),
    };
    setMessages([...messages, outlineMessage]);
  };

  const handleSummarizeSources = () => {
    const summaryMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'assistant',
      content: `Here's a summary of relevant information from your connected sources:\n\n- GitHub: Recent commits show implementation of data pipeline\n- Knowledge base: Found 3 relevant policy documents\n- LinkedIn: Team composition data available`,
      timestamp: new Date(),
    };
    setMessages([...messages, summaryMessage]);
  };

  return (
    <Sidebar side="right" className="border-l">
      <SidebarHeader className="border-b p-4">
        <h2 className="font-semibold text-lg">AI Assistant</h2>
        <p className="text-xs text-muted-foreground">Ask questions or request help</p>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="px-4 py-2 space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start"
              size="sm"
              onClick={handleGenerateOutline}
            >
              Generate outline
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              size="sm"
              onClick={handleSummarizeSources}
            >
              Summarize sources
            </Button>
          </SidebarGroupContent>
        </SidebarGroup>

        <Separator />

        <SidebarGroup className="flex-1">
          <SidebarGroupContent>
            <ScrollArea className="h-[calc(100vh-300px)] px-4">
              <div className="space-y-4 py-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      <span className="text-xs opacity-70 mt-1 block">
                        {message.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask a question..."
            className="text-sm"
          />
          <Button onClick={handleSend} size="sm">
            Send
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
