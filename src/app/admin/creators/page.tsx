"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable, Column } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function AdminCreatorsPage() {
  const columns: Column<any>[] = [
    { header: "Creator", accessor: (row: any) => <div className="flex items-center gap-3"><img src={row.avatar} className="w-8 h-8 rounded-full" /><span>{row.name}</span></div> },
    { header: "Niche", accessor: "niche" },
    { header: "Plan", accessor: (row: any) => <Badge variant="info">{row.plan}</Badge> },
    { header: "Lifetime Earnings", accessor: "earnings" },
    { header: "Status", accessor: (row: any) => <Badge variant={row.approved ? "success" : "warning"}>{row.approved ? "Approved" : "Pending"}</Badge> },
    { header: "Actions", accessor: () => <Button variant="outline" size="sm">Manage</Button> },
  ];

  const genericData = [
    { name: "John Creator", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=john", niche: "Tech", plan: "Pro Creator", earnings: "₹24,500", approved: true },
    { name: "Amy Smith", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=amy", niche: "Lifestyle", plan: "Studio Plus", earnings: "₹112,000", approved: true },
    { name: "New User", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=new", niche: "Gaming", plan: "Starter", earnings: "₹0", approved: false },
  ];

  return (
    <DashboardLayout allowedRole="admin">
      <PageHeader 
        title="Manage Creators" 
        description="Review creator applications and monitor performance." 
      />
      <DataTable columns={columns} data={genericData} />
    </DashboardLayout>
  );
}
