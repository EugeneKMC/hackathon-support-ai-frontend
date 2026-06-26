"use client";

import { useId, type ChangeEvent, type FormEvent, type RefObject } from "react";
import { RiAttachment2, RiEmotionLine, RiSendPlaneFill } from "react-icons/ri";
import { Button } from "@/components/ui/button";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
  disabled?: boolean;
  placeholder?: string;
};

const ChatComposer = ({
  value,
  onChange,
  onSubmit,
  inputRef,
  disabled = false,
  placeholder = "Type a message…",
}: Props) => {
  const inputId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (disabled) return;
    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 border-t border-border px-4 py-3 md:px-6"
    >
      <label htmlFor={inputId} className="sr-only">
        Type a message
      </label>

      <button
        type="button"
        aria-label="Add attachment"
        className="hidden shrink-0 rounded-full p-2 text-foreground-300 transition-colors hover:bg-muted hover:text-foreground sm:inline-flex"
      >
        <RiAttachment2 className="size-5" aria-hidden />
      </button>

      <div className="flex flex-1 items-center gap-2 rounded-full border border-input bg-paper-50 px-4 py-1">
        <input
          id={inputId}
          ref={inputRef}
          value={value}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            onChange(event.target.value)
          }
          placeholder={placeholder}
          autoComplete="off"
          disabled={disabled}
          className="min-w-0 flex-1 bg-transparent py-2 text-sm text-foreground placeholder:text-foreground-300 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        />
        <button
          type="button"
          aria-label="Add emoji"
          className="shrink-0 rounded-full p-1 text-foreground-300 transition-colors hover:text-foreground"
        >
          <RiEmotionLine className="size-5" aria-hidden />
        </button>
      </div>

      <Button
        type="submit"
        size="icon"
        rounded="full"
        aria-label="Send message"
        disabled={disabled || !value.trim()}
      >
        <RiSendPlaneFill className="size-5" aria-hidden />
      </Button>
    </form>
  );
};

export default ChatComposer;
