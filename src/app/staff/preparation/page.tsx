"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Button } from "@/components/ui/Button";
import { CheckSquare } from "lucide-react";

export default function StaffPreparationPage() {
  return (
    <DashboardLayout allowedRole="staff">
      <PageHeader 
        title="Studio Preparation" 
        description="Complete room checklists before creator arrival." 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DashboardCard title="Studio A Checklist (Due 1:30 PM)">
          <div className="space-y-3">
            {[
              "Clear memory cards on Cameras 1-3",
              "Check battery levels on wireless mics",
              "Vacuum floor and wipe desk surfaces",
              "Reset RGB lighting to default profile",
              "Refresh mini-fridge with water/coffee"
            ].map((item, i) => (
              <label key={i} className="flex items-start gap-3 p-3 rounded border border-dark-border bg-dark-bg/50 cursor-pointer hover:border-brand-purple/50 transition-colors">
                <input type="checkbox" className="mt-1 rounded bg-dark-surface border-dark-border text-brand-purple focus:ring-brand-purple" />
                <span className="text-gray-300 text-sm">{item}</span>
              </label>
            ))}
          </div>
          <Button className="w-full mt-6">Mark Room Ready</Button>
        </DashboardCard>

        <DashboardCard title="Studio B Checklist (Due 4:00 PM)">
          <div className="space-y-3 opacity-50">
            {[
              "Format audio interface SD card",
              "Sanitize microphone pop filters",
              "Adjust boom arms to neutral position",
              "Check headphone amp levels"
            ].map((item, i) => (
              <label key={i} className="flex items-start gap-3 p-3 rounded border border-dark-border bg-dark-bg/50 cursor-not-allowed">
                <input type="checkbox" disabled className="mt-1 rounded bg-dark-surface border-dark-border text-brand-purple focus:ring-brand-purple" />
                <span className="text-gray-300 text-sm">{item}</span>
              </label>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-6 text-gray-500" disabled>Start Preparation</Button>
        </DashboardCard>
      </div>
    </DashboardLayout>
  );
}
