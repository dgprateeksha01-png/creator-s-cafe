"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { activeCampaigns } from "@/lib/data/mockData";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function CreatorCollaborationsPage() {
  const columns = [
    { header: "Brand / Campaign", accessor: "name" as const },
    { 
      header: "Payout", 
      accessor: (row: any) => <span className="text-white font-medium">{row.budget}</span> 
    },
    { 
      header: "Status", 
      accessor: (row: any) => (
        <Badge variant={row.status === "Active" ? "success" : "info"}>
          {row.status}
        </Badge>
      ) 
    },
    { 
      header: "Timeline", 
      accessor: (row: any) => (
        <div className="w-24 bg-dark-bg rounded-full h-1.5 mt-2">
          <div className="bg-brand-purple h-1.5 rounded-full" style={{ width: `${row.progress}%` }}></div>
        </div>
      )
    },
    { 
      header: "Action", 
      accessor: () => <Button variant="outline" size="sm">Manage</Button> 
    },
  ];

  return (
    <DashboardLayout allowedRole="creator">
      <PageHeader 
        title="Brand Collaborations" 
        description="Manage your active sponsorships and brand deals." 
      />
      
      <div className="mb-10">
        <DataTable 
          title="Active Deals" 
          columns={columns} 
          data={activeCampaigns} 
        />
      </div>

    </DashboardLayout>
  );
}
