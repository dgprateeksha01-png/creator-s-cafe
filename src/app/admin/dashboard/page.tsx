"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useAuth } from "@/lib/contexts/AuthContext";
import { StatsCard } from "@/components/ui/StatsCard";
import { DollarSign, Search, Shield, Users, Video, Briefcase } from "lucide-react";
import { DashboardCard } from "@/components/ui/DashboardCard";

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout allowedRole="admin">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-white tracking-tight">
            System Overview
          </h1>
          <p className="text-gray-400 mt-1">Global platform metrics and operations.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard title="Total Creators" value="1,248" icon={Users} trend={{ value: 5.4, isPositive: true }} />
        <StatsCard title="Total Brands" value="312" icon={Briefcase} trend={{ value: 2.1, isPositive: true }} />
        <StatsCard title="Monthly Revenue" value="₹45,600" icon={DollarSign} trend={{ value: 8.4, isPositive: true }} />
        <StatsCard title="Studio Usage" value="84%" icon={Video} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DashboardCard title="Recent Platform Activity">
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center gap-4 py-2 border-b border-dark-border last:border-0 last:pb-0">
                  <div className="w-8 h-8 rounded-full bg-dark-surface flex items-center justify-center">
                    <Shield className="w-4 h-4 text-brand-purple" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">System notification {i}</p>
                    <p className="text-xs text-gray-400">Activity logged {" "} {i * 2} mins ago</p>
                  </div>
                  <span className="text-xs text-gray-500">System</span>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>
      </div>
    </DashboardLayout>
  );
}


