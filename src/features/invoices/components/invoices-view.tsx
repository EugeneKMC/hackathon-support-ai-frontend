"use client";

import { useState } from "react";
import { RiFileTextFill } from "react-icons/ri";
import PageHeader from "@/features/navigation/components/page-header";
import Pagination from "@/components/ui/pagination";
import useInvoices from "@/api/client/invoices/fetch/use-invoices";
import InvoicesTable from "@/features/invoices/components/invoices-table";
import InvoiceDetailDrawer from "@/features/invoices/components/invoice-detail-drawer";
import type { Invoice } from "@/types/invoice/invoice-types";

const PAGE_SIZE = 15;

const InvoicesView = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [selected, setSelected] = useState<Invoice | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { data, isPending } = useInvoices({ pageNumber, pageSize: PAGE_SIZE });
  const page = data?.data;

  const handleRowClick = (invoice: Invoice) => {
    setSelected(invoice);
    setDrawerOpen(true);
  };

  return (
    <>
      <PageHeader title="Invoice" icon={RiFileTextFill} />
      <main className="mx-auto w-full max-w-7xl flex-1 p-6 md:p-10">
        <p className="mb-4 text-sm text-foreground-300">
          {typeof page?.totalCount === "number"
            ? `${page.totalCount} invoices`
            : "Loading invoices…"}
        </p>

        <InvoicesTable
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

      <InvoiceDetailDrawer
        invoice={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  );
};

export default InvoicesView;
