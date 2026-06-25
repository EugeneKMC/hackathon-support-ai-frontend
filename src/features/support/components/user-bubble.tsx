import Avatar from "@/components/ui/avatar";

type Props = {
  body: string;
  timestamp: string;
  initials: string;
  name: string;
};

const UserBubble = ({ body, timestamp, initials, name }: Props) => {
  return (
    <div className="flex items-start justify-end gap-2">
      <div className="flex max-w-[75%] flex-col items-end">
        <div className="rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
          <p className="whitespace-pre-wrap break-words">{body}</p>
        </div>
        <span className="mt-1 px-1 text-xs text-foreground-300">
          {timestamp}
        </span>
      </div>
      <Avatar src="" alt={name} fallback={initials} size="default" />
    </div>
  );
};

export default UserBubble;
