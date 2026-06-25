"use client";

import { QUICK_REPLIES } from "@/features/support/config/mock-conversation";

type Props = {
  onSelect: (reply: string) => void;
};

const QuickReplies = ({ onSelect }: Props) => {
  return (
    <div className="flex flex-wrap gap-2">
      {QUICK_REPLIES.map((reply) => (
        <button
          key={reply}
          type="button"
          onClick={() => onSelect(reply)}
          className="rounded-full border border-primary px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary-100"
        >
          {reply}
        </button>
      ))}
    </div>
  );
};

export default QuickReplies;
