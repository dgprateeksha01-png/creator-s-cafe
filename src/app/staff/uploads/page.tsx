"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { DataTable } from "@/components/ui/DataTable";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { UploadCloud } from "lucide-react";

export default function StaffUploadsPage() {
  const columns = [
    { header: "File Name", accessor: "name" as const },
    { header: "Linked Task", accessor: "task" as const },
    { header: "Size", accessor: "size" as const },
    { header: "Status", accessor: (row: any) => <Badge variant={row.status === "Scanned & Verified" ? "success" : "info"}>{row.status}</Badge> },
  ];

  const data = [
    { name: "Final_Render_V2_Alex.mp4", task: "EDT-2023", size: "4.2 GB", status: "Scanned & Verified" },
    { name: "Color_Graded_B_Roll.zip", task: "EDT-2024", size: "12.8 GB", status: "Processing..." },
  ];

  return (
    <DashboardLayout allowedRole="staff">
      <PageHeader 
        title="Deliverables Upload" 
        description="Securely upload finished project files for creator review." 
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <DashboardCard className="lg:col-span-1 border-dashed border-2 bg-dark-bg/20 text-center py-12">
          <UploadCloud className="w-12 h-12 mx-auto text-brand-purple mb-4" />
          <h3 className="font-semibold text-white mb-2">Drag & Drop Files</h3>
          <p className="text-sm text-gray-500 mb-6">Support for MP4, MOV, ZIP up to 50GB</p>
          <Button variant="secondary">Select Files</Button>
        </DashboardCard>

        <div className="lg:col-span-2">
           <DataTable title="Recent Uploads" columns={columns} data={data} />
        </div>
      </div>
    </DashboardLayout>
  );
}
