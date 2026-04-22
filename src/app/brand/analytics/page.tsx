"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatsCard } from "@/components/ui/StatsCard";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Activity, Users, Eye } from "lucide-react";

export default function BrandAnalyticsPage() {
  return (
    <DashboardLayout allowedRole="brand">
      <PageHeader title="Campaign Analytics" description="Measure the performance and ROI of your creator partnerships." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard title="Total Impressions" value="1.2M" icon={Eye} trend={{value: 14.5, isPositive: true}} />
        <StatsCard title="Total Engagement" value="84.5K" icon={Activity} trend={{value: 8.2, isPositive: true}} />
        <StatsCard title="Unique Reach" value="890K" icon={Users} trend={{value: 11.1, isPositive: true}} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="Engagement over Time">
          <div className="h-64 flex items-end justify-between gap-2 mt-4 border-t border-dark-border border-dashed pt-4">
            {/* Mock chart bars */}
             {[40, 60, 45, 80, 50, 90, 75].map((val, i) => (
                <div key={i} className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-full bg-brand-purple/20 rounded-t-sm rounded-b-md relative flex justify-center pb-2">
                    <div 
                      className="absolute bottom-0 w-full bg-gradient-to-t from-brand-purple to-brand-pink rounded-md"
                      style={{ height: `${val}%`, minHeight: '10%' }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">Day {i+1}</span>
                </div>
              ))}
          </div>
        </DashboardCard>

        <DashboardCard title="Platform Performance">
           <div className="space-y-6 mt-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-white">Instagram Reels</span>
                <span className="text-gray-400">45%</span>
              </div>
              <div className="w-full bg-dark-surface rounded-full h-2">
                <div className="bg-brand-pink h-2 rounded-full w-[45%]"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-white">YouTube Integrations</span>
                <span className="text-gray-400">35%</span>
              </div>
              <div className="w-full bg-dark-surface rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full w-[35%]"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-white">TikTok Posts</span>
                <span className="text-gray-400">20%</span>
              </div>
              <div className="w-full bg-dark-surface rounded-full h-2">
                <div className="bg-[#00f2fe] h-2 rounded-full w-[20%]"></div>
              </div>
            </div>
           </div>
        </DashboardCard>
      </div>
    </DashboardLayout>
  );
}
