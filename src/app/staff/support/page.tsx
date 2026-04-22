"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function StaffSupportPage() {
  const columns = [
    { header: "Ticket ID", accessor: "id" as const },
    { header: "Creator", accessor: "creator" as const },
    { header: "Issue", accessor: "issue" as const },
    { header: "Priority", accessor: (row: any) => <Badge variant={row.priority === "High" ? "error" : "warning"}>{row.priority}</Badge> },
    { header: "Action", accessor: () => <Button variant="outline" size="sm">Respond</Button> },
  ];

  const data = [
    { id: "SUP-901", creator: "Alex Morgan", issue: "Need help connecting custom lens to Cam A", priority: "High" },
    { id: "SUP-902", creator: "Sarah J.", issue: "Guest Wi-Fi password isn't working", priority: "Low" },
  ];

  return (
    <DashboardLayout allowedRole="staff">
      <PageHeader 
        title="Creator Support" 
        description="Handle immediate assistance requests from creators in the building." 
      />
      <DataTable columns={columns} data={data} emptyMessage="No active support tickets." />
    </DashboardLayout>
  );
}
