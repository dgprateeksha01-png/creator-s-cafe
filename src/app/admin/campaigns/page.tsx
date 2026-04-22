"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { activeCampaigns } from "@/lib/data/mockData";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function AdminCampaignsPage() {
  const columns = [
    { header: "ID", accessor: "id" as const },
    { header: "Campaign Name", accessor: "name" as const },
    { header: "Brand", accessor: () => "HyperTech" }, /* Mocking brand */
    { header: "Creators Assigned", accessor: "creators" as const },
    { header: "Budget", accessor: "budget" as const },
    { 
      header: "Status", 
      accessor: (row: any) => (
        <Badge variant={row.status === "Active" ? "success" : "info"}>
          {row.status}
        </Badge>
      ) 
    },
    { header: "Actions", accessor: () => <Button variant="outline" size="sm">Audit</Button> },
  ];

  return (
    <DashboardLayout allowedRole="admin">
      <PageHeader 
        title="Manage Campaigns" 
        description="Oversee brand campaigns and monitor successful creator matches." 
      />
      <DataTable columns={columns} data={activeCampaigns} />
    </DashboardLayout>
  );
}
