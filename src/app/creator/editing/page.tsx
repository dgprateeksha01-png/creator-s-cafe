"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { editingTasks } from "@/lib/data/mockData";
import { Clock, Plus } from "lucide-react";

export default function CreatorEditingPage() {
  return (
    <DashboardLayout allowedRole="creator">
      <PageHeader 
        title="Editing Requests" 
        description="Track the status of your raw footage being handled by our elite editors." 
        action={<Button><Plus className="w-4 h-4 mr-2" /> Request Edit</Button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="font-heading font-semibold text-lg text-white">In Progress</h3>
          {editingTasks.filter(t => t.status !== "Completed").map(task => (
            <DashboardCard key={task.id} className="border-brand-blue/30 shadow-[0_4px_20px_rgba(59,130,246,0.05)]">
               <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-semibold text-white">{task.title}</h4>
                    <p className="text-sm text-gray-400 mt-1">ID: {task.id}</p>
                  </div>
                  <Badge variant="info">{task.status}</Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300 mb-4">
                  <Clock className="w-4 h-4 text-brand-pink" />
                  <span>Due: {task.due}</span>
                </div>
                <p className="text-sm text-gray-500 mb-4">Editor assigned: Sarah J.</p>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="flex-1">View Brief</Button>
                  <Button variant="secondary" size="sm" className="flex-1">Message Editor</Button>
                </div>
            </DashboardCard>
          ))}
        </div>

        <div className="space-y-6">
          <h3 className="font-heading font-semibold text-lg text-white">Completed Drafts</h3>
          {editingTasks.filter(t => t.status === "Completed").map(task => (
            <DashboardCard key={task.id} className="opacity-80 hover:opacity-100 transition-opacity">
               <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-semibold text-white">{task.title}</h4>
                    <p className="text-sm text-gray-400 mt-1">ID: {task.id}</p>
                  </div>
                  <Badge variant="success">Review Ready</Badge>
                </div>
                <div className="flex gap-3">
                  <Button variant="primary" size="sm" className="flex-1">Review & Download</Button>
                </div>
            </DashboardCard>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
