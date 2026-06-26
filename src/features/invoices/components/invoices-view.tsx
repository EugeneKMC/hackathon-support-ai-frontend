"use client";

import { useState } from "react";
import { RiFileTextFill } from "react-icons/ri";
import PageHeader from "@/features/navigation/components/page-header";
import Pagination from "@/components/ui/pagination";
import SearchInput from "@/components/ui/search-input";
import AiInterpretationChip from "@/components/ui/ai-interpretation-chip";
import useDebouncedValue from "@/lib/hooks/use-debounced-value";
import useInvoices from "@/api/client/invoices/fetch/use-invoices";
import useInvoicePreview from "@/api/client/invoices/fetch/use-invoice-preview";
import InvoicesTable from "@/features/invoices/components/invoices-table";
import InvoicesKpiRow from "@/features/invoices/components/invoices-kpi-row";
import InvoiceDetailDrawer from "@/features/invoices/components/invoice-detail-drawer";
import type { Invoice } from "@/types/invoice/invoice-types";

const PAGE_SIZE = 15;

const InvoicesView = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Invoice | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const debouncedSearch = useDebouncedValue(search, 350);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPageNumber(1);
  };

  const { data, isPending, isFetching } = useInvoices({
    pageNumber,
    pageSize: PAGE_SIZE,
    search: debouncedSearch || undefined,
  });
  const preview = useInvoicePreview();
  const page = data?.data;
  const ai = page?.ai;
  const aiActive = isFetching && debouncedSearch.length > 0;

  const handleRowClick = (invoice: Invoice) => {
    setSelected(invoice);
    setDrawerOpen(true);
  };

  return (
    <>
      <PageHeader title="Invoice" icon={RiFileTextFill} />
      <main className="mx-auto w-full max-w-7xl flex-1 p-6 md:p-10">
        <p className="mb-4 text-sm text-foreground-300">
          Track billing, due dates, and payment status.
        </p>

        <div className="mb-6">
          <InvoicesKpiRow
            latest={preview.data?.data.latest ?? null}
            incoming={preview.data?.data.incoming ?? null}
            totalCount={page?.totalCount}
            isLoading={preview.isPending}
          />
        </div>

        <div className="mb-4 flex flex-col gap-3">
          <SearchInput
            value={search}
            onChange={handleSearchChange}
            isSearching={isFetching}
            aiActive={aiActive}
            placeholder={'Search invoices — try "pending invoices for March to June"'}
            className="w-full sm:max-w-md"
          />
          {ai?.handledByAi ? (
            <AiInterpretationChip interpretation={ai.interpretation} />
          ) : null}
        </div>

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
