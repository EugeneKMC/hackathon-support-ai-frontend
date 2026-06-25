"use client";

import { RiDashboardFill } from "react-icons/ri";
import { useAuth } from "@/features/auth/context/auth-provider";
import PageHeader from "@/features/navigation/components/page-header";
import LatestInvoiceCard from "@/features/dashboard/components/latest-invoice-card";
import IncomingInvoiceCard from "@/features/dashboard/components/incoming-invoice-card";
import AvailableSeatsCard from "@/features/dashboard/components/available-seats-card";
import ServiceRequestsTable from "@/features/dashboard/components/service-requests-table";
import useInvoicePreview from "@/api/client/invoices/fetch/use-invoice-preview";
import useSeatSummary from "@/api/client/seats/fetch/use-seat-summary";
import useServiceRequests from "@/api/client/service-requests/fetch/use-service-requests";

const DashboardOverview = () => {
  const { client } = useAuth();
  const greetingName = client?.primaryContact ?? client?.companyName;

  const invoicePreview = useInvoicePreview();
  const seatSummary = useSeatSummary();
  const serviceRequests = useServiceRequests({ pageNumber: 1, pageSize: 10 });

  const invoiceLoading = invoicePreview.isPending;
  const seatsLoading = seatSummary.isPending;
  const requestsLoading = serviceRequests.isPending;

  return (
    <>
      <PageHeader title="Dashboard" icon={RiDashboardFill} />
      <main className="mx-auto w-full max-w-6xl flex-1 p-6 md:p-10">
        <div className="mb-6 space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Welcome back{greetingName ? `, ${greetingName}` : ""}
          </h2>
          {client?.companyName ? (
            <p className="text-sm text-foreground-300">{client.companyName}</p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <LatestInvoiceCard
            invoice={invoicePreview.data?.data.latest ?? null}
            isLoading={invoiceLoading}
          />
          <IncomingInvoiceCard
            invoice={invoicePreview.data?.data.incoming ?? null}
            isLoading={invoiceLoading}
          />
          <AvailableSeatsCard
            seats={seatSummary.data?.data ?? null}
            isLoading={seatsLoading}
          />
        </div>

        <div className="mt-6">
          <ServiceRequestsTable
            requests={serviceRequests.data?.data.items ?? []}
            isLoading={requestsLoading}
          />
        </div>
      </main>
    </>
  );
};

export default DashboardOverview;
