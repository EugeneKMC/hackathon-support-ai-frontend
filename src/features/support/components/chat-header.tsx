import AssistantAvatar from "@/features/support/components/assistant-avatar";
import {
  ASSISTANT_NAME,
  ASSISTANT_STATUS,
} from "@/features/support/config/mock-conversation";

const ChatHeader = () => {
  return (
    <header className="flex items-center gap-3 border-b border-border px-4 py-3 md:px-6">
      <AssistantAvatar size="lg" />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">
          {ASSISTANT_NAME}
        </p>
        <p className="flex items-center gap-1.5 truncate text-xs text-foreground-300">
          <span
            className="size-2 shrink-0 rounded-full bg-primary"
            aria-hidden
          />
          {ASSISTANT_STATUS}
        </p>
      </div>
    </header>
  );
};

export default ChatHeader;
