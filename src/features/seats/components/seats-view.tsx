"use client";

import { useState } from "react";
import { RiArmchairFill } from "react-icons/ri";
import PageHeader from "@/features/navigation/components/page-header";
import Pagination from "@/components/ui/pagination";
import SearchInput from "@/components/ui/search-input";
import AiInterpretationChip from "@/components/ui/ai-interpretation-chip";
import useDebouncedValue from "@/lib/hooks/use-debounced-value";
import useSeats from "@/api/client/seats/fetch/use-seats";
import useSeatSummary from "@/api/client/seats/fetch/use-seat-summary";
import SeatsTable from "@/features/seats/components/seats-table";
import SeatsKpiRow from "@/features/seats/components/seats-kpi-row";
import SeatDetailDrawer from "@/features/seats/components/seat-detail-drawer";
import type { Seat } from "@/types/seat/seat-types";

const PAGE_SIZE = 15;

const SeatsView = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Seat | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const debouncedSearch = useDebouncedValue(search, 350);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPageNumber(1);
  };

  const { data, isPending, isFetching } = useSeats({
    pageNumber,
    pageSize: PAGE_SIZE,
    search: debouncedSearch || undefined,
  });
  const summary = useSeatSummary();
  const page = data?.data;
  const ai = page?.ai;
  const aiActive = isFetching && debouncedSearch.length > 0;

  const handleRowClick = (seat: Seat) => {
    setSelected(seat);
    setDrawerOpen(true);
  };

  return (
    <>
      <PageHeader title="Seats" icon={RiArmchairFill} />
      <main className="mx-auto w-full max-w-7xl flex-1 p-6 md:p-10">
        <p className="mb-4 text-sm text-foreground-300">
          Monitor seat allocation and utilization.
        </p>

        <div className="mb-6">
          <SeatsKpiRow
            summary={summary.data?.data ?? null}
            isLoading={summary.isPending}
          />
        </div>

        <div className="mb-4 flex flex-col gap-3">
          <SearchInput
            value={search}
            onChange={handleSearchChange}
            isSearching={isFetching}
            aiActive={aiActive}
            placeholder={'Search seats — try "occupied seats on the 5th floor"'}
            className="w-full sm:max-w-md"
          />
          {ai?.handledByAi ? (
            <AiInterpretationChip interpretation={ai.interpretation} />
          ) : null}
        </div>

        <SeatsTable
          items={page?.items ?? []}
          isLoading={isPending}
          onRowClick={handleRowClick}
        />

        {page ? (
          <div className="mt-4">
            <Pagination
              pageNumber={page.pageNumber}
              totalPages={page.totalPages}
              hasNextPage={page.hasNextPage}
              hasPreviousPage={page.hasPreviousPage}
              totalCount={page.totalCount}
              onPageChange={setPageNumber}
            />
          </div>
        ) : null}
      </main>

      <SeatDetailDrawer
        seat={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  );
};

export default SeatsView;
