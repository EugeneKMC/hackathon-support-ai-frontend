"use client";

import { FC } from "react";
import { FaFileAlt } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { IoMdRemoveCircleOutline } from "react-icons/io";

type Props = {
  name?: string;
  size?: number;
  description?: string;
  onDelete?: () => void;
  onClick?: () => void;
  className?: string;
};

const truncateFileName = (
  name: string | undefined,
  maxLength: number = 30,
): string => {
  if (!name) return "";
  if (name.length <= maxLength) return name;
  const extension = name.split(".").pop() || "";
  const baseName = name.substring(0, name.lastIndexOf("."));
  const truncatedBase = baseName.substring(0, maxLength - extension.length - 4);
  return `${truncatedBase}...${extension}`;
};

const formatFileSize = (bytes: number): string => {
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(2)}MB`;
};

const FileButton: FC<Props> = ({
  name,
  size,
  description,
  onDelete,
  onClick,
  className,
}) => {
  return (
    <div
      onClick={() => onClick?.()}
      className={cn(
        "bg-card flex w-full items-center justify-between rounded-lg border p-3 transition-colors",
        className,
        onClick && "hover:bg-muted cursor-pointer",
      )}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      <div className="flex flex-1 items-center gap-x-2 overflow-hidden">
        <div className="w-fit">
          <FaFileAlt className="size-6" />
        </div>
        <div className="space-y-1">
          <p className="text-foreground text-xs leading-3 font-semibold">
            {truncateFileName(name)}
          </p>
          {size && (
            <p className="text-foreground-300 text-[10px] leading-[10px]">
              {formatFileSize(size)}
            </p>
          )}
          {description && (
            <p className="text-foreground-300 text-[10px] leading-[10px]">
              {description}
            </p>
          )}
        </div>
      </div>

      {onDelete && (
        <Button
          size="icon"
          variant="ghost"
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="hover:bg-destructive/30! shrink-0 rounded-full p-1"
        >
          <IoMdRemoveCircleOutline className="text-destructive size-5" />
        </Button>
      )}
    </div>
  );
};

export default FileButton;
