"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatsCard } from "@/components/ui/StatsCard";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Activity, Users, Video } from "lucide-react";

export default function AdminAnalyticsPage() {
  return (
    <DashboardLayout allowedRole="admin">
      <PageHeader title="Platform Analytics" description="System-level metrics and growth trends." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard title="Monthly Active Users" value="8,402" icon={Users} trend={{value: 14.5, isPositive: true}} />
        <StatsCard title="Studio Utilization" value="84%" icon={Video} trend={{value: 2.2, isPositive: true}} />
        <StatsCard title="Platform Uptime" value="99.99%" icon={Activity} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="User Growth (YTD)">
          <div className="h-64 flex items-end justify-between gap-2 mt-4 border-t border-dark-border border-dashed pt-4">
             {[40, 45, 50, 65, 80, 95].map((val, i) => (
                <div key={i} className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-full bg-brand-pink/20 rounded-t-sm rounded-b-md relative flex justify-center pb-2">
                    <div 
                      className="absolute bottom-0 w-full bg-gradient-to-t from-brand-pink to-brand-purple rounded-md"
                      style={{ height: `${val}%`, minHeight: '10%' }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">M{i+1}</span>
                </div>
              ))}
          </div>
        </DashboardCard>
      </div>
    </DashboardLayout>
  );
}
