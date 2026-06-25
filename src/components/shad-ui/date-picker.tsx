"use client";

import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { ShadButton } from "@/components/shad-ui/button";
import { Calendar } from "@/components/shad-ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/shad-ui/popover";
import { FORM_SIZE_CLASSNAME } from "@/constants/form-component-size";
import { cn } from "@/lib/utils";
import { FC, useState } from "react";
import { Matcher } from "react-day-picker";

type Props = {
  id?: string;
  name?: string;
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  disabledDates?: Matcher[];
  disabled?: boolean;
  captionLayout?: "dropdown" | "label" | "dropdown-months" | "dropdown-years";
};

const ShadDatePicker: FC<Props> = ({
  id,
  value,
  onChange,
  disabledDates,
  disabled,
  captionLayout = "label",
}) => {
  const [date, setDate] = useState<Date | undefined>(value ?? undefined);
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger id={id} asChild>
        <ShadButton
          variant="outline"
          data-empty={!date}
          className={cn(
            "data-[empty=true]:text-muted-foreground dark:bg-foreground/10 dark:hover:bg-foreground/15 w-full justify-between text-left font-normal",
            FORM_SIZE_CLASSNAME.default,
          )}
          disabled={disabled}
        >
          {date ? format(date, "MMMM dd, yyyy") : <span>Pick a date</span>}
          <CalendarIcon />
        </ShadButton>
      </PopoverTrigger>
      <PopoverContent
        className="w-auto p-0"
        onInteractOutside={(event) => {
          const target = event.target as Element | null;
          if (
            target?.closest(
              "[data-radix-select-content],[data-radix-select-viewport],[data-radix-popper-content-wrapper]",
            )
          ) {
            event.preventDefault();
          }
        }}
      >
        <Calendar
          mode="single"
          selected={date}
          onSelect={(date) => {
            setDate(date);
            onChange?.(date);
            setOpen(false);
          }}
          disabled={disabledDates}
          captionLayout={captionLayout}
        />
      </PopoverContent>
    </Popover>
  );
};

export default ShadDatePicker;
