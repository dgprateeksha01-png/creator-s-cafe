"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function StaffSessionsPage() {
  return (
    <DashboardLayout allowedRole="staff">
      <PageHeader 
        title="Today's Sessions" 
        description="Monitor ongoing live recording sessions and provide assistance." 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <DashboardCard className="border-brand-purple/50 shadow-[0_0_15px_rgba(139,92,246,0.1)]">
          <div className="flex justify-between items-start mb-4">
            <div>
               <h3 className="text-xl font-bold font-heading text-white mb-1">Studio A (Video)</h3>
               <p className="text-sm text-brand-pink">Live Recording</p>
            </div>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
          </div>
          
          <div className="bg-dark-bg p-3 rounded-lg border border-dark-border mb-4">
            <p className="text-sm text-gray-400 mb-1">Creator: <span className="text-white font-medium">Alex Morgan</span></p>
            <p className="text-sm text-gray-400 mb-1">Format: <span className="text-white">Tech Review 4K</span></p>
            <p className="text-sm text-gray-400">Time: <span className="text-white">10:00 AM - 2:00 PM</span></p>
          </div>
          
          <div className="flex gap-2.5">
            <Button variant="secondary" className="flex-1">Join Comms</Button>
            <Button variant="danger" className="px-3">End</Button>
          </div>
        </DashboardCard>
        
        <DashboardCard>
          <div className="flex justify-between items-start mb-4">
            <div>
               <h3 className="text-xl font-bold font-heading text-white mb-1">Studio B (Podcast)</h3>
               <p className="text-sm text-gray-400">Setting Up</p>
            </div>
            <Badge variant="warning">Starting Soon</Badge>
          </div>
          
          <div className="bg-dark-bg p-3 rounded-lg border border-dark-border mb-4">
            <p className="text-sm text-gray-400 mb-1">Creator: <span className="text-white font-medium">Sarah J.</span></p>
            <p className="text-sm text-gray-400 mb-1">Format: <span className="text-white">Interview (2 Mics)</span></p>
            <p className="text-sm text-gray-400">Time: <span className="text-white">2:30 PM - 4:00 PM</span></p>
          </div>
          
          <div className="flex gap-2.5">
            <Button variant="outline" className="flex-1">Mark Ready</Button>
          </div>
        </DashboardCard>
      </div>
    </DashboardLayout>
  );
}
