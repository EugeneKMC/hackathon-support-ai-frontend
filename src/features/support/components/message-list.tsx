import AssistantBubble from "@/features/support/components/assistant-bubble";
import AssistantEmailMessage from "@/features/support/components/assistant-email-message";
import AssistantTypingIndicator from "@/features/support/components/assistant-typing-indicator";
import UserBubble from "@/features/support/components/user-bubble";
import type { SupportMessage } from "@/features/support/types/support-types";

type Props = {
  messages: SupportMessage[];
  userName: string;
  userInitials: string;
  accountName: string;
  isTyping: boolean;
  onQuickReply: (reply: string) => void;
  onReply: () => void;
  onForward: () => void;
};

const MessageList = ({
  messages,
  userName,
  userInitials,
  accountName,
  isTyping,
  onQuickReply,
  onReply,
  onForward,
}: Props) => {
  return (
    <div className="flex flex-col gap-4">
      {messages.map((message) => {
        if (message.sender === "user") {
          return (
            <UserBubble
              key={message.id}
              body={message.body}
              timestamp={message.timestamp}
              initials={userInitials}
              name={userName}
            />
          );
        }

        if (message.kind === "invoice") {
          return (
            <AssistantEmailMessage
              key={message.id}
              greeting={message.greeting}
              invoice={message.invoice}
              timestamp={message.timestamp}
              userName={userName}
              accountName={accountName}
              onQuickReply={onQuickReply}
              onReply={onReply}
              onForward={onForward}
            />
          );
        }

        return (
          <AssistantBubble
            key={message.id}
            body={message.body}
            timestamp={message.timestamp}
          />
        );
      })}

      {isTyping && <AssistantTypingIndicator />}
    </div>
  );
};

export default MessageList;
