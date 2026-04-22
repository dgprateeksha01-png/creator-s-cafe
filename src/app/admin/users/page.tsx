"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function AdminUsersPage() {
  const columns = [
    { header: "Name", accessor: "name" as const },
    { header: "Email", accessor: "email" as const },
    { 
      header: "Role", 
      accessor: (row: any) => (
        <span className="capitalize">{row.role}</span>
      ) 
    },
    { 
      header: "Status", 
      accessor: (row: any) => (
        <Badge variant={row.status === "Active" ? "success" : "error"}>{row.status}</Badge>
      ) 
    },
    { 
      header: "Actions", 
      accessor: () => (
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Edit</Button>
          <Button variant="danger" size="sm">Suspend</Button>
        </div>
      ) 
    },
  ];

  const genericData = [
    { name: "Admin Setup", email: "admin@demo.com", role: "admin", status: "Active" },
    { name: "John Creator", email: "creator@demo.com", role: "creator", status: "Active" },
    { name: "Jane Brand", email: "brand@demo.com", role: "brand", status: "Active" },
    { name: "Mike Staff", email: "staff@demo.com", role: "staff", status: "Active" },
    { name: "Banned User", email: "banned@demo.com", role: "creator", status: "Suspended" },
  ];

  return (
    <DashboardLayout allowedRole="admin">
      <PageHeader 
        title="Manage All Users" 
        description="Global directory of all platform accounts." 
        action={<Button>+ Invite User</Button>}
      />
      <DataTable 
        columns={columns} 
        data={genericData} 
      />
    </DashboardLayout>
  );
}
