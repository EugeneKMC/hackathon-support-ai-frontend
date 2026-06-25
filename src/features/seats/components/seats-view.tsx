"use client";

import { useState } from "react";
import { RiArmchairFill } from "react-icons/ri";
import PageHeader from "@/features/navigation/components/page-header";
import Pagination from "@/components/ui/pagination";
import useSeats from "@/api/client/seats/fetch/use-seats";
import SeatsTable from "@/features/seats/components/seats-table";
import SeatDetailDrawer from "@/features/seats/components/seat-detail-drawer";
import type { Seat } from "@/types/seat/seat-types";

const PAGE_SIZE = 15;

const SeatsView = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [selected, setSelected] = useState<Seat | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { data, isPending } = useSeats({ pageNumber, pageSize: PAGE_SIZE });
  const page = data?.data;

  const handleRowClick = (seat: Seat) => {
    setSelected(seat);
    setDrawerOpen(true);
  };

  return (
    <>
      <PageHeader title="Seats" icon={RiArmchairFill} />
      <main className="mx-auto w-full max-w-7xl flex-1 p-6 md:p-10">
        <p className="mb-4 text-sm text-foreground-300">
          {typeof page?.totalCount === "number"
            ? `${page.totalCount} seats`
            : "Loading seats…"}
        </p>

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
