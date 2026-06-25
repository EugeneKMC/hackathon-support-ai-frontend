import { ShadButton } from "@/components/shad-ui/button";
import { FORM_SIZE_CLASSNAME } from "@/constants/form-component-size";
import { cn } from "@/lib/utils";
import { CustomFieldProps } from "@/types/component-types";
import { FC } from "react";
import { MdClose } from "react-icons/md";

export type ShadInputProps = Omit<React.ComponentProps<"input">, "size"> &
  CustomFieldProps & {
    prependIcon?: React.ReactNode;
    appendIcon?: React.ReactNode;
    appendText?: string;
    manualError?: boolean;
    clearable?: boolean;

    // ref?: React.RefObject<HTMLInputElement>;
  };

const ShadInput: FC<ShadInputProps> = ({
  className,
  type,
  prependIcon,
  appendIcon,
  appendText,
  manualError,
  ref,
  size,
  clearable,
  ...props
}) => {
  return (
    <div className="relative flex w-full items-center">
      {prependIcon && <div className="absolute left-3">{prependIcon}</div>}
      <input
        type={type}
        className={cn(
          "border-input placeholder:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground file:text-foreground focus-visible:ring-ring text-foreground dark:bg-foreground/10 dark:hover:bg-foreground/15 flex w-full rounded-lg border text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          FORM_SIZE_CLASSNAME[size ?? "default"],
          // md:text-sm"
          appendIcon ? "pr-10" : "",
          prependIcon ? "pl-10" : "",
          appendText ? "pr-[50px]" : "",
          manualError ? "border-destructive focus-visible:ring-destructive" : "",
          clearable ? "pr-10" : "",
          className,
        )}
        ref={ref}
        {...props}
      />
      {appendIcon && <div className="absolute right-3">{appendIcon}</div>}
      {appendText && (
        <div
          className={cn(
            "text-foreground-300 absolute right-1.5 bottom-1.5 text-[9px] leading-none",
            manualError ? "text-destructive font-bold" : "",
          )}
        >
          {appendText}
        </div>
      )}
      {clearable && (
        <ShadButton
          size="icon"
          variant="ghost"
          className="absolute right-1.5 rounded-full"
          disabled={props.value === ""}
          onClick={() => {
            props.onChange?.({
              target: {
                value: "",
              },
            } as React.ChangeEvent<HTMLInputElement>);
          }}
          type="button"
        >
          <MdClose className="text-foreground size-4" />
        </ShadButton>
      )}
    </div>
  );
};

export { ShadInput };
