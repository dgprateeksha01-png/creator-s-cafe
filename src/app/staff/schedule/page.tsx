"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { upcomingBookings } from "@/lib/data/mockData";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function StaffSchedulePage() {
  const columns = [
    { header: "Time", accessor: "time" as const },
    { header: "Studio Selection", accessor: "studio" as const },
    { header: "Expected Creator", accessor: () => "John Creator" },
    { header: "Special Requests", accessor: () => "None" },
    { 
      header: "Status", 
      accessor: (row: any) => (
        <Badge variant={row.status === "Confirmed" ? "success" : "warning"}>
          {row.status}
        </Badge>
      ) 
    },
    { header: "Actions", accessor: () => <Button variant="outline" size="sm">Manage</Button> },
  ];

  return (
    <DashboardLayout allowedRole="staff">
      <PageHeader 
        title="Master Schedule" 
        description="View all bookings and creator appointments across all studios." 
      />
      <DataTable columns={columns} data={upcomingBookings} />
    </DashboardLayout>
  );
}
