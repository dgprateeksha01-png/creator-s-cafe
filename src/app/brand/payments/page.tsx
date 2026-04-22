"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatsCard } from "@/components/ui/StatsCard";
import { DataTable, Column } from "@/components/ui/DataTable";
import { DollarSign, FileText, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function BrandPaymentsPage() {
  const columns: Column<any>[] = [
    { header: "Invoice ID", accessor: "id" },
    { header: "Description", accessor: "description" },
    { header: "Amount", accessor: (row: any) => <span className="font-medium text-white">{row.amount}</span> },
    { header: "Status", accessor: (row: any) => <Badge variant={row.status === "Paid" ? "success" : "warning"}>{row.status}</Badge> },
    { header: "Action", accessor: () => <Button variant="ghost" size="sm"><FileText className="w-4 h-4" /></Button> }
  ];

  const data = [
    { id: "INV-2023-081", description: "Alex Morgan - YouTube Integration", amount: "₹1,500.00", status: "Paid" },
    { id: "INV-2023-082", description: "Studio B Rental - 4 hours", amount: "₹300.00", status: "Paid" },
    { id: "INV-2023-083", description: "Sarah J. - TikTok Campaign Upfront", amount: "₹850.00", status: "Pending" },
  ];

  return (
    <DashboardLayout allowedRole="brand">
      <PageHeader title="Payments & Invoices" description="Manage your billing, budgets, and creator payouts." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard title="Total Spent" value="₹12,450.00" icon={DollarSign} trend={{value: 4.2, isPositive: true}} />
        <StatsCard title="Outstanding Balances" value="₹850.00" icon={FileText} />
        <StatsCard title="Average Campaign Cost" value="₹4,150.00" icon={ArrowUpRight} />
      </div>

      <DataTable title="Billing History" columns={columns} data={data} />
    </DashboardLayout>
  );
}
