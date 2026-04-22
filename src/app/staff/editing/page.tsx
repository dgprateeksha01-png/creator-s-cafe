"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { editingTasks } from "@/lib/data/mockData";
import { FolderDown, PlayCircle } from "lucide-react";

export default function StaffEditingPage() {
  return (
    <DashboardLayout allowedRole="staff">
      <PageHeader 
        title="Editing Tasks" 
        description="Manage your assigned post-production jobs." 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {editingTasks.map(task => (
          <DashboardCard key={task.id} className={task.status === "Completed" ? "opacity-60" : ""}>
             <div className="flex justify-between items-start mb-4">
                <Badge variant={task.status === "Completed" ? "success" : task.status === "In Progress" ? "info" : "warning"}>
                  {task.status}
                </Badge>
                <span className="text-sm text-gray-500">{task.id}</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">{task.title}</h3>
              <p className="text-sm text-brand-pink mb-4">Due: {task.due}</p>
              
              <div className="bg-dark-bg p-3 rounded-lg border border-dark-border mb-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <FolderDown className="w-4 h-4 text-gray-400" />
                  <span className="text-xs text-gray-300">Raw Files (45GB)</span>
                </div>
                <Button variant="ghost" size="sm">DL</Button>
              </div>

              {task.status !== "Completed" ? (
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 text-xs">Update Status</Button>
                  <Button variant="primary" className="flex-1 text-xs">Upload Draft</Button>
                </div>
              ) : (
                <Button variant="outline" className="w-full text-xs" disabled>Completed</Button>
              )}
          </DashboardCard>
        ))}
      </div>
    </DashboardLayout>
  );
}
