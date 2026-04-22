"use client";

import React from "react";
import { DataTable } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DownloadCloud } from "lucide-react";

export function PaymentHistoryTable() {
  const columns = [
    { header: "Invoice ID", accessor: "id" as const },
    { header: "Plan", accessor: "plan" as const },
    { header: "Amount", accessor: "amount" as const },
    { header: "Date", accessor: "date" as const },
    { header: "Status", accessor: (row: any) => <Badge variant={row.status === "Paid" ? "success" : "warning"}>{row.status}</Badge> },
    { 
      header: "Action", 
      accessor: () => (
        <Button variant="ghost" size="sm" className="hidden md:flex gap-2">
          <DownloadCloud className="w-4 h-4" /> DL
        </Button>
      ) 
    },
  ];

  const data = [
    { id: "INV-2024-005", plan: "Pro Plan", amount: "₹8,998", date: "Oct 25, 2024", status: "Paid" },
    { id: "INV-2024-004", plan: "Pro Plan", amount: "₹8,998", date: "Sep 25, 2024", status: "Paid" },
    { id: "INV-2024-003", plan: "Starter Plan", amount: "₹4,718", date: "Aug 25, 2024", status: "Paid" },
    { id: "INV-2024-002", plan: "Starter Plan", amount: "₹4,718", date: "Jul 25, 2024", status: "Paid" },
    { id: "INV-2024-001", plan: "Starter Plan", amount: "₹4,718", date: "Jun 25, 2024", status: "Paid" },
  ];

  return (
    <div className="mt-8">
      <DataTable title="Payment History" columns={columns} data={data} emptyMessage="No payment history found." />
    </div>
  );
}
