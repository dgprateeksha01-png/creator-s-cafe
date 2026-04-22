"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Button } from "@/components/ui/Button";
import { FileDown, Calendar as CalendarIcon, DollarSign, Users } from "lucide-react";

export default function AdminReportsPage() {
  return (
    <DashboardLayout allowedRole="admin">
      <PageHeader 
        title="System Reports" 
        description="Generate and download CSV/PDF reports for platform activity." 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DashboardCard title="Financial Reports">
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-dark-bg/50 rounded-lg border border-dark-border">
              <div className="flex items-center gap-3 text-white">
                <DollarSign className="w-5 h-5 text-brand-purple" />
                <span>Monthly Revenue Summary</span>
              </div>
              <Button variant="outline" size="sm"><FileDown className="w-4 h-4 mr-2" /> Download</Button>
            </div>
            <div className="flex justify-between items-center p-3 bg-dark-bg/50 rounded-lg border border-dark-border">
              <div className="flex items-center gap-3 text-white">
                <DollarSign className="w-5 h-5 text-brand-purple" />
                <span>Creator Payouts (YTD)</span>
              </div>
              <Button variant="outline" size="sm"><FileDown className="w-4 h-4 mr-2" /> Download</Button>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard title="Operational Reports">
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-dark-bg/50 rounded-lg border border-dark-border">
              <div className="flex items-center gap-3 text-white">
                <CalendarIcon className="w-5 h-5 text-brand-blue" />
                <span>Studio Utilization Logs</span>
              </div>
              <Button variant="outline" size="sm"><FileDown className="w-4 h-4 mr-2" /> Download</Button>
            </div>
            <div className="flex justify-between items-center p-3 bg-dark-bg/50 rounded-lg border border-dark-border">
              <div className="flex items-center gap-3 text-white">
                <Users className="w-5 h-5 text-brand-pink" />
                <span>New User Registrations</span>
              </div>
              <Button variant="outline" size="sm"><FileDown className="w-4 h-4 mr-2" /> Download</Button>
            </div>
          </div>
        </DashboardCard>
      </div>
    </DashboardLayout>
  );
}
