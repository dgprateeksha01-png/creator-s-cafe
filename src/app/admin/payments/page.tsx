"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatsCard } from "@/components/ui/StatsCard";
import { DollarSign, ArrowDownLeft, ArrowUpRight } from "lucide-react";

export default function AdminPaymentsPage() {
  const columns = [
    { header: "Transaction ID", accessor: "id" as const },
    { header: "From / To", accessor: "party" as const },
    { header: "Type", accessor: (row: any) => <Badge variant={row.type === "Inbound" ? "success" : "info"}>{row.type}</Badge> },
    { header: "Amount", accessor: (row: any) => <span className="font-medium text-white">{row.amount}</span> },
    { header: "Status", accessor: (row: any) => <Badge variant={row.status === "Completed" ? "success" : "warning"}>{row.status}</Badge> },
    { header: "Action", accessor: () => <Button variant="outline" size="sm">Details</Button> }
  ];

  const data = [
    { id: "TXN-001", party: "HyperTech (Brand)", type: "Inbound", amount: "₹5,000.00", status: "Completed" },
    { id: "TXN-002", party: "John Creator (Creator)", type: "Outbound", amount: "₹4,250.00", status: "Pending" },
    { id: "TXN-003", party: "Fresh Kicks (Brand)", type: "Inbound", amount: "₹12,000.00", status: "Completed" },
  ];

  return (
    <DashboardLayout allowedRole="admin">
      <PageHeader title="Global Payments" description="Monitor platform revenue, brand invoices, and creator payouts." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard title="Total Platform Revenue" value="₹245,600" icon={DollarSign} trend={{value: 12.4, isPositive: true}} />
        <StatsCard title="Pending Creator Payouts" value="₹18,450" icon={ArrowUpRight} />
        <StatsCard title="Pending Brand Invoices" value="₹42,000" icon={ArrowDownLeft} />
      </div>

      <DataTable title="All Transactions" columns={columns} data={data} />
    </DashboardLayout>
  );
}
