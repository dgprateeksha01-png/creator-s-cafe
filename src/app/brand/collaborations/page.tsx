"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable, Column } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function BrandCollaborationsPage() {
  const columns: Column<any>[] = [
    { header: "Creator", accessor: (row: any) => <div className="flex items-center gap-3"><img src={row.avatar} className="w-8 h-8 rounded-full" /><span className="text-white font-medium">{row.name}</span></div> },
    { header: "Campaign", accessor: "campaign" },
    { header: "Status", accessor: (row: any) => <Badge variant={row.status === "Approved" ? "success" : "warning"}>{row.status}</Badge> },
    { header: "Deliverables", accessor: "deliverables" },
    { header: "Actions", accessor: () => <Button variant="outline" size="sm">Review</Button> },
  ];

  const data = [
    { name: "Alex Morgan", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex", campaign: "Summer Fitness Launch", status: "In Progress", deliverables: "1/3 Complete" },
    { name: "Sarah J.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah", campaign: "Neon Nights Setup", status: "Pending Review", deliverables: "Ready for review" },
  ];

  return (
    <DashboardLayout allowedRole="brand">
      <PageHeader title="Collaborations" description="Manage active creator deals and review deliverables." />
      <DataTable columns={columns} data={data} />
    </DashboardLayout>
  );
}
