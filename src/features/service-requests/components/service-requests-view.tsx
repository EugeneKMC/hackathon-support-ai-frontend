"use client";

import { useState } from "react";
import { RiToolsFill } from "react-icons/ri";
import PageHeader from "@/features/navigation/components/page-header";
import Pagination from "@/components/ui/pagination";
import SearchInput from "@/components/ui/search-input";
import AiInterpretationChip from "@/components/ui/ai-interpretation-chip";
import useDebouncedValue from "@/lib/hooks/use-debounced-value";
import useServiceRequests from "@/api/client/service-requests/fetch/use-service-requests";
import ServiceRequestsTable from "@/features/service-requests/components/service-requests-table";
import ServiceRequestsKpiRow from "@/features/service-requests/components/service-requests-kpi-row";
import ServiceRequestDetailDrawer from "@/features/service-requests/components/service-request-detail-drawer";
import type { ServiceRequest } from "@/types/service-request/service-request-types";

const PAGE_SIZE = 15;

const ServiceRequestsView = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<ServiceRequest | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const debouncedSearch = useDebouncedValue(search, 350);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPageNumber(1);
  };

  const { data, isPending, isFetching } = useServiceRequests({
    pageNumber,
    pageSize: PAGE_SIZE,
    search: debouncedSearch || undefined,
  });
  const page = data?.data;
  const ai = page?.ai;
  const aiActive = isFetching && debouncedSearch.length > 0;

  const handleRowClick = (request: ServiceRequest) => {
    setSelected(request);
    setDrawerOpen(true);
  };

  return (
    <>
      <PageHeader title="Service Request" icon={RiToolsFill} />
      <main className="mx-auto w-full max-w-7xl flex-1 p-6 md:p-10">
        <p className="mb-4 text-sm text-foreground-300">
          Track and follow up on support tickets.
        </p>

        <div className="mb-6">
          <ServiceRequestsKpiRow
            totalCount={page?.totalCount}
            latest={page?.items[0] ?? null}
            isLoading={isPending}
          />
        </div>

        <div className="mb-4 flex flex-col gap-3">
          <SearchInput
            value={search}
            onChange={handleSearchChange}
            isSearching={isFetching}
            aiActive={aiActive}
            placeholder={'Search requests — try "open tickets raised this week"'}
            className="w-full sm:max-w-md"
          />
          {ai?.handledByAi ? (
            <AiInterpretationChip interpretation={ai.interpretation} />
          ) : null}
        </div>

        <ServiceRequestsTable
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

      <ServiceRequestDetailDrawer
        request={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  );
};

export default ServiceRequestsView;
