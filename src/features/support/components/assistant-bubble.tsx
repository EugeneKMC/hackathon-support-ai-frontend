import AssistantAvatar from "@/features/support/components/assistant-avatar";

type Props = {
  body: string;
  timestamp: string;
};

const AssistantBubble = ({ body, timestamp }: Props) => {
  return (
    <div className="flex items-start gap-2">
      <AssistantAvatar />
      <div className="flex max-w-[75%] flex-col items-start">
        <div className="rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm text-foreground">
          <p className="whitespace-pre-wrap break-words">{body}</p>
        </div>
        <span className="mt-1 px-1 text-xs text-foreground-300">
          {timestamp}
        </span>
      </div>
    </div>
  );
};

export default AssistantBubble;
