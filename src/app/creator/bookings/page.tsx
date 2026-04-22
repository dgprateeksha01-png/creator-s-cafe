"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { upcomingBookings } from "@/lib/data/mockData";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function CreatorBookingsPage() {
  const columns = [
    { header: "Booking ID", accessor: "id" as keyof typeof upcomingBookings[0] },
    { header: "Date", accessor: "date" as keyof typeof upcomingBookings[0] },
    { header: "Time", accessor: "time" as keyof typeof upcomingBookings[0] },
    { header: "Studio", accessor: "studio" as keyof typeof upcomingBookings[0] },
    { 
      header: "Status", 
      accessor: (row: any) => (
        <Badge variant={row.status === "Confirmed" ? "success" : "warning"}>
          {row.status}
        </Badge>
      ) 
    },
    { 
      header: "Actions", 
      accessor: () => (
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Reschedule</Button>
          <Button variant="danger" size="sm">Cancel</Button>
        </div>
      ) 
    },
  ];

  return (
    <DashboardLayout allowedRole="creator">
      <PageHeader 
        title="My Bookings" 
        description="Manage your upcoming and past studio reservations." 
        action={<Button>Book New Slot</Button>}
      />
      
      <div className="mb-10">
        <DataTable 
          title="Upcoming Bookings" 
          columns={columns} 
          data={upcomingBookings} 
        />
      </div>

      <div>
        <DataTable 
          title="Past Bookings" 
          columns={columns.slice(0, 5)} 
          data={[]} 
          emptyMessage="No past bookings found."
        />
      </div>
    </DashboardLayout>
  );
}
