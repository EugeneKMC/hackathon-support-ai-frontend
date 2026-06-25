"use client";

import { useState } from "react";
import { RiToolsFill } from "react-icons/ri";
import PageHeader from "@/features/navigation/components/page-header";
import Pagination from "@/components/ui/pagination";
import useServiceRequests from "@/api/client/service-requests/fetch/use-service-requests";
import ServiceRequestsTable from "@/features/service-requests/components/service-requests-table";
import ServiceRequestDetailDrawer from "@/features/service-requests/components/service-request-detail-drawer";
import type { ServiceRequest } from "@/types/service-request/service-request-types";

const PAGE_SIZE = 15;

const ServiceRequestsView = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [selected, setSelected] = useState<ServiceRequest | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { data, isPending } = useServiceRequests({
    pageNumber,
    pageSize: PAGE_SIZE,
  });
  const page = data?.data;

  const handleRowClick = (request: ServiceRequest) => {
    setSelected(request);
    setDrawerOpen(true);
  };

  return (
    <>
      <PageHeader title="Service Request" icon={RiToolsFill} />
      <main className="mx-auto w-full max-w-7xl flex-1 p-6 md:p-10">
        <p className="mb-4 text-sm text-foreground-300">
          {typeof page?.totalCount === "number"
            ? `${page.totalCount} service requests`
            : "Loading service requests…"}
        </p>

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
