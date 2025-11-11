import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Badge } from '@/components/ui/badge';
import { Question } from '@/lib/types';

interface ElementsBarProps {
  question: Question;
}

export default function ElementsBar({ question }: ElementsBarProps) {
  return (
    <Sidebar side="left" className="border-r">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Suggested Sources</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {question.suggestedSources.map((source, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuButton>
                    <span>{source}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Outline Sections</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {question.outlineSections.map((section, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuButton>
                    <Badge variant="outline" className="mr-2 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center">
                      {index + 1}
                    </Badge>
                    <span className="text-sm">{section}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
