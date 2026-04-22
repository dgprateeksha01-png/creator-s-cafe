"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SettingsForm } from "@/components/ui/SettingsForm";

export default function StaffSettingsPage() {
  return (
    <DashboardLayout allowedRole="staff">
      <PageHeader 
        title="Staff & Editor Settings" 
        description="Manage your staff profile, notification logic, and workflow preferences." 
      />
      <SettingsForm />
    </DashboardLayout>
  );
}
