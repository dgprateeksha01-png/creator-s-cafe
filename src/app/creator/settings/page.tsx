"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { useAuth } from "@/lib/contexts/AuthContext";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Button } from "@/components/ui/Button";
import { SettingsForm } from "@/components/ui/SettingsForm";

export default function CreatorSettingsPage() {
  const { user } = useAuth();
  
  return (
    <DashboardLayout allowedRole="creator">
      <PageHeader 
        title="Settings" 
        description="Manage your account settings and preferences." 
      />
      <SettingsForm />
    </DashboardLayout>
  );
}
