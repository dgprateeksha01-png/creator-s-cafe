"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable, Column } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function AdminBrandsPage() {
  const columns: Column<any>[] = [
    { header: "Brand Name", accessor: (row: any) => <div className="flex items-center gap-3"><div className="w-8 h-8 rounded bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center font-bold">{row.name.charAt(0)}</div><span>{row.name}</span></div> },
    { header: "Industry", accessor: "industry" },
    { header: "Active Campaigns", accessor: "campaigns" },
    { header: "Total Spent", accessor: "spent" },
    { header: "Status", accessor: (row: any) => <Badge variant={row.verified ? "success" : "warning"}>{row.verified ? "Verified" : "Pending"}</Badge> },
    { header: "Actions", accessor: () => <Button variant="outline" size="sm">Manage</Button> },
  ];

  const genericData = [
    { name: "HyperTech", industry: "Technology", campaigns: 3, spent: "₹12,500", verified: true },
    { name: "Fresh Kicks", industry: "Apparel", campaigns: 1, spent: "₹4,000", verified: true },
    { name: "Startup Inc", industry: "Software", campaigns: 0, spent: "₹0", verified: false },
  ];

  return (
    <DashboardLayout allowedRole="admin">
      <PageHeader 
        title="Manage Brands" 
        description="Verify brand accounts and monitor their platform activity." 
      />
      <DataTable columns={columns} data={genericData} />
    </DashboardLayout>
  );
}
