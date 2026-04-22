"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SettingsForm } from "@/components/ui/SettingsForm";

export default function BrandSettingsPage() {
  return (
    <DashboardLayout allowedRole="brand">
      <PageHeader 
        title="Settings" 
        description="Manage your brand account settings, billing, and team access." 
      />
      <SettingsForm />
    </DashboardLayout>
  );
}
