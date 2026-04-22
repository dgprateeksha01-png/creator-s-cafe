"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { upcomingBookings } from "@/lib/data/mockData";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function AdminBookingsPage() {
  const columns = [
    { header: "ID", accessor: "id" as const },
    { header: "Creator", accessor: () => "John Creator" }, /* Mocking creator mapping for admin view */
    { header: "Date", accessor: "date" as const },
    { header: "Time", accessor: "time" as const },
    { header: "Studio", accessor: "studio" as const },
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
    <DashboardLayout allowedRole="admin">
      <PageHeader 
        title="Manage Bookings" 
        description="Monitor all studio reservations and resolve scheduling conflicts." 
      />
      <DataTable columns={columns} data={upcomingBookings} />
    </DashboardLayout>
  );
}
