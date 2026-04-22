"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { activeCampaigns } from "@/lib/data/mockData";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function BrandCampaignsPage() {
  const columns = [
    { header: "Campaign Name", accessor: "name" as const },
    { header: "Budget", accessor: "budget" as const },
    { header: "Creators Hired", accessor: "creators" as const },
    { 
      header: "Status", 
      accessor: (row: any) => (
        <Badge variant={
          row.status === "Active" ? "success" : 
          row.status === "Planning" ? "warning" : "info"
        }>{row.status}</Badge>
      ) 
    },
    { 
      header: "Performance", 
      accessor: (row: any) => (
        <div className="w-24 bg-dark-bg rounded-full h-1.5 mt-2">
          <div className="bg-brand-blue h-1.5 rounded-full" style={{ width: `${row.progress}%` }}></div>
        </div>
      )
    },
    { 
      header: "Actions", 
      accessor: () => <Button variant="outline" size="sm">Dashboard</Button> 
    },
  ];

  return (
    <DashboardLayout allowedRole="brand">
      <PageHeader title="All Campaigns" description="View and manage your active and past influencer campaigns." />
      
      <div className="mb-10">
        <DataTable 
          title="Active Campaigns" 
          columns={columns} 
          data={activeCampaigns} 
        />
      </div>

      <div>
        <DataTable 
          title="Completed Campaigns" 
          columns={columns} 
          data={[]} 
          emptyMessage="No completed campaigns yet."
        />
      </div>
    </DashboardLayout>
  );
}
