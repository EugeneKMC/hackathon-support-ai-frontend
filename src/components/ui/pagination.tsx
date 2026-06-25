"use client";

import { RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";

type Props = {
  pageNumber: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  totalCount?: number;
  onPageChange: (page: number) => void;
};

const Pagination = ({
  pageNumber,
  totalPages,
  hasNextPage,
  hasPreviousPage,
  totalCount,
  onPageChange,
}: Props) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-foreground-300">
        Page {pageNumber} of {Math.max(totalPages, 1)}
        {typeof totalCount === "number" ? ` · ${totalCount} total` : ""}
      </p>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!hasPreviousPage}
          onClick={() => onPageChange(pageNumber - 1)}
        >
          <RiArrowLeftSLine className="size-4" aria-hidden />
          Prev
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!hasNextPage}
          onClick={() => onPageChange(pageNumber + 1)}
        >
          Next
          <RiArrowRightSLine className="size-4" aria-hidden />
        </Button>
      </div>
    </div>
  );
};

export default Pagination;
