"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SettingsForm } from "@/components/ui/SettingsForm";

export default function AdminSettingsPage() {
  return (
    <DashboardLayout allowedRole="admin">
      <PageHeader 
        title="Admin Settings" 
        description="Configure global platform preferences and system security controls." 
      />
      <SettingsForm />
    </DashboardLayout>
  );
}
