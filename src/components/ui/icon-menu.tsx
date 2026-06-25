"use client";

import { FC, useMemo, useState } from "react";
import { MdClose } from "react-icons/md";
import type { IconType } from "react-icons";
import { Button } from "@/components/ui/button";
import Input from "@/components/ui/input";
import { SelectOption } from "@/types/component-types";
import { cn } from "@/lib/utils";

export type IconMenuProps = {
  id: string;
  options: SelectOption[];
  icon: IconType;
  placeholder: string;
  selected?: string | number | (string | number)[];
  onSelect: (value: string | number | undefined) => void;
  isLoading?: boolean;
  // onOpenChange?: (open: boolean) => void;
  showOptions: boolean;
  setShowOptions: (value: boolean) => void;
};

const IconMenu: FC<IconMenuProps> = ({
  id,
  options,
  icon,
  placeholder,
  selected,
  onSelect,
  isLoading,
  // onOpenChange,
  showOptions,
  setShowOptions,
}) => {
  const Icon = icon as React.ElementType;

  // const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("");

  const isMultiple = Array.isArray(selected);
  const isValueSelected = isMultiple
    ? selected.length > 0
    : selected !== undefined;

  const filteredOptions = useMemo(() => {
    return options.filter((option) =>
      option.label.toLowerCase().includes(filter.toLowerCase()),
    );
  }, [options, filter]);

  // const handleOpenChange = () => {
  //   // const value = !open;

  //   setOpen((prev) => {
  //     if (onOpenChange) {
  //       onOpenChange(!prev);
  //     }
  //     return !prev;
  //   });

  //   // if (onOpenChange) {
  //   //   onOpenChange(value);
  //   // }
  // };

  return (
    <>
      <Button
        type="button"
        variant="iconMenu"
        onClick={() => setShowOptions(!showOptions)}
        className="relative overflow-visible"
      >
        {showOptions && <MdClose className="text-foreground size-6.5" />}

        {!showOptions && <Icon className="text-foreground/70 size-6.5" />}

        {isValueSelected && !showOptions && (
          <div
            className={cn(
              "bg-foreground border-background text-background absolute -top-1 -right-1.5 z-30 flex size-6 items-center justify-center rounded-full border-3 font-bold",
            )}
          >
            <p className="text-background text-[12px] leading-0">
              {isMultiple && selected.length}
            </p>
          </div>
        )}
      </Button>

      {showOptions && (
        <div className="bg-background absolute inset-x-0 top-19.5 z-20 space-y-3">
          <div className="border-input bg-card w-full space-y-4 overflow-hidden rounded-3xl border px-3 py-4">
            {/* <div className="flex items-end justify-end">
              <Button
                size="icon"
                variant="ghost"
                type="button"
                className="rounded-full"
              >
                <MdClose className="text-foreground-300 size-6.5" />
              </Button>
            </div> */}
            <div className="flex items-center gap-x-1.5 px-1">
              <Input
                id={`${id}-filter`}
                placeholder={placeholder}
                size="sm"
                className="bg-background! flex-1 rounded-lg"
                // prependIcon={<Icon className="text-foreground-300 size-6.5" />}
                value={filter}
                clearable
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFilter(e.target.value)
                }
              />
              <Button
                variant="outline"
                type="button"
                className="rounded-lg"
                onClick={() => onSelect(undefined)}
                disabled={!isValueSelected}
              >
                Remove Selected
              </Button>
            </div>
            <div className="medium-scroll max-h-[40vh] space-y-1 overflow-y-auto p-1">
              {!isLoading && (
                <ul className="space-y-1.5">
                  {filteredOptions.map((option) => (
                    <li
                      key={option.id}
                      className={cn(
                        "text-foreground-300 hover:bg-muted relative cursor-pointer rounded-lg p-3 font-semibold transition-all duration-40",
                        isMultiple
                          ? selected?.includes(option.value)
                            ? "text-foreground"
                            : ""
                          : selected === option.value && "text-foreground",
                      )}
                      onClick={() => onSelect(option.value)}
                    >
                      {option.label}
                    </li>
                  ))}
                </ul>
              )}

              {/* <div className="flex items-center justify-end pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  type="button"
                  className="rounded-full"
                >
                  Clear All
                </Button>
              </div> */}
            </div>
          </div>
        </div>
      )}

      {/* {open && (
        <div className="absolute inset-0 z-20 space-y-3 bg-black">
          <Button
            type="button"
            variant="iconMenu"
            onClick={() => setOpen(false)}
            className="absolute top-0 right-[calc(100%+0.625rem)] flex size-15.5 shrink-0 cursor-pointer items-center justify-center rounded-full border"
          >
            <FaAngleLeft className="text-foreground/70 mr-0.5 size-6.5" />
          </Button>
          <div className="flex items-center gap-x-2.5">
            <Input
              id={`${id}-filter`}
              placeholder={placeholder}
              size="lg"
              className="bg-neutral flex-1 rounded-full bg-neutral-900 pl-11"
              prependIcon={<Icon className="text-foreground-300 size-6.5" />}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>

          <div className="border-input w-full overflow-hidden rounded-3xl border bg-neutral-900 px-2 py-3">
            <div className="medium-scroll max-h-[40vh] space-y-1 overflow-y-auto p-1">
              {!isLoading && (
                <ul className="space-y-1.5">
                  {filteredOptions.map((option) => (
                    <li
                      key={option.id}
                      className={cn(
                        "text-foreground-300 relative cursor-pointer rounded-lg p-3 font-semibold transition-all duration-40 hover:bg-neutral-700",
                        isMultiple
                          ? selected?.includes(option.value)
                            ? "text-foreground"
                            : ""
                          : selected === option.value && "text-foreground",
                      )}
                      onClick={() => onSelect(option.value)}
                    >
                      {option.label}
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex items-center justify-end pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  type="button"
                  className="rounded-full"
                >
                  Clear All
                </Button>
              </div>
            </div>
          </div>
        </div>
      )} */}
    </>
  );
};

export default IconMenu;
