import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, MessageSquare } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader, EmptyState } from '@/components/common/SharedUI';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { MOCK_CONVERSATIONS } from '@/services/mockData';
import type { Conversation, ChatMessage } from '@/types/types';
import { cn } from '@/lib/utils';

export default function VisitorChatPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const [active, setActive] = useState<Conversation | null>(MOCK_CONVERSATIONS[0] ?? null);
  const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const sendMessage = () => {
    if (!input.trim() || !active) return;
    const msg: ChatMessage = {
      id: `m${Date.now()}`, conversationId: active.id, senderId: 'visitor',
      senderName: 'You', senderRole: 'visitor',
      text: input.trim(), timestamp: new Date().toISOString(),
    };
    setConversations(prev => prev.map(c =>
      c.id === active.id ? { ...c, messages: [...c.messages, msg] } : c
    ));
    setActive(prev => prev ? { ...prev, messages: [...prev.messages, msg] } : prev);
    setInput('');
  };

  return (
    <DashboardLayout>
      <PageHeader title={t('visitor.chatHistory.title')} />

      {conversations.length === 0 ? (
        <EmptyState icon={MessageSquare} title="No conversations yet" description="Start a chat from any booth page." />
      ) : (
        <div className="flex rounded-lg border border-border bg-card overflow-hidden h-[calc(100vh-12rem)]">
          {/* Conversation list */}
          <div className="w-60 shrink-0 border-e border-border flex flex-col">
            <div className="px-3 py-2 border-b border-border">
              <p className="text-xs font-semibold text-muted-foreground uppercase">Conversations</p>
            </div>
            <ScrollArea className="flex-1">
              {conversations.map(conv => (
                <button key={conv.id} onClick={() => setActive(conv)}
                  className={cn(
                    'w-full text-start px-3 py-3 border-b border-border last:border-0 hover:bg-muted/40 transition-colors',
                    active?.id === conv.id && 'bg-primary/5 border-s-2 border-s-primary'
                  )}>
                  <p className="text-sm font-medium text-foreground truncate">{conv.boothName}</p>
                  <p className="text-xs text-muted-foreground truncate">{conv.exhibitorName}</p>
                </button>
              ))}
            </ScrollArea>
          </div>

          {/* Chat window */}
          <div className="flex-1 min-w-0 flex flex-col">
            {active ? (
              <>
                <div className="px-4 py-2.5 border-b border-border flex items-center gap-2">
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="text-xs bg-secondary">{active.exhibitorName[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{active.exhibitorName}</p>
                    <p className="text-xs text-muted-foreground">{active.boothName}</p>
                  </div>
                </div>
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-3">
                    {active.messages.map(msg => (
                      <div key={msg.id} className={cn('flex', msg.senderRole === 'visitor' ? 'justify-end' : 'justify-start')}>
                        <div className={cn('max-w-[70%] rounded-lg px-3 py-2 text-sm',
                          msg.senderRole === 'visitor' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
                        )}>
                          <p>{msg.text}</p>
                          <p className="text-xs mt-0.5 opacity-70">
                            {new Date(msg.timestamp).toLocaleTimeString('en-US', { timeStyle: 'short' })}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={scrollRef} />
                  </div>
                </ScrollArea>
                <div className="p-3 border-t border-border flex items-center gap-2">
                  <Input value={input} onChange={e => setInput(e.target.value)}
                    placeholder={t('exhibitor.chat.typeMessage')}
                    onKeyDown={e => e.key === 'Enter' && sendMessage()} className="flex-1" />
                  <Button size="icon" onClick={sendMessage} disabled={!input.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-sm text-muted-foreground">Select a conversation</div>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
