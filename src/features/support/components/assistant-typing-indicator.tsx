import AssistantAvatar from "@/features/support/components/assistant-avatar";

const AssistantTypingIndicator = () => {
  return (
    <div className="flex items-start gap-2" aria-label="Support agent is typing">
      <AssistantAvatar />
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-muted px-4 py-3">
        <span className="size-2 animate-bounce rounded-full bg-foreground-300 [animation-delay:-0.3s]" />
        <span className="size-2 animate-bounce rounded-full bg-foreground-300 [animation-delay:-0.15s]" />
        <span className="size-2 animate-bounce rounded-full bg-foreground-300" />
      </div>
    </div>
  );
};

export default AssistantTypingIndicator;
