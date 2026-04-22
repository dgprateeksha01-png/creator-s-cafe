"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useAuth } from "@/lib/contexts/AuthContext";
import { StatsCard } from "@/components/ui/StatsCard";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Badge } from "@/components/ui/Badge";
import { activeCampaigns } from "@/lib/data/mockData";
import { Briefcase, CreditCard, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function BrandDashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout allowedRole="brand">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-white tracking-tight">
            Welcome, {user?.name?.split(" ")[0]}!
          </h1>
          <p className="text-gray-400 mt-1">Manage your brand's creator campaigns and ROI.</p>
        </div>
        <Button variant="primary">Create Campaign</Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard 
          title="Active Campaigns" 
          value="3" 
          icon={Briefcase} 
        />
        <StatsCard 
          title="Total Budget Spent" 
          value="₹12,450" 
          icon={CreditCard} 
          trend={{ value: 4, isPositive: true }} 
        />
        <StatsCard 
          title="Creators Hired" 
          value="16" 
          icon={Users} 
        />
        <StatsCard 
          title="Avg Engagement" 
          value="4.8%" 
          icon={Zap} 
          trend={{ value: 1.2, isPositive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          <DashboardCard title="Active Campaigns">
            <div className="space-y-4">
              {activeCampaigns.map((campaign) => (
                <div key={campaign.id} className="p-4 border border-dark-border rounded-xl bg-dark-bg/50">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-semibold text-white">{campaign.name}</h4>
                      <p className="text-sm text-gray-400 mt-1">Budget: {campaign.budget} • Creators: {campaign.creators}</p>
                    </div>
                    <Badge variant={
                      campaign.status === "Active" ? "success" : 
                      campaign.status === "Planning" ? "warning" : "info"
                    }>{campaign.status}</Badge>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Progress</span>
                      <span>{campaign.progress}%</span>
                    </div>
                    <div className="w-full bg-dark-surface rounded-full h-2">
                      <div 
                        className="bg-brand-blue h-2 rounded-full" 
                        style={{ width: `${campaign.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        {/* Side Column */}
        <div className="space-y-6">
          <DashboardCard title="Matching Creators">
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=creator${i}`} 
                    className="w-10 h-10 rounded-full border border-dark-border bg-dark-surface" 
                    alt="avatar" 
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">Top Creator {i}</p>
                    <p className="text-xs text-gray-400 truncate">Tech & Lifestyle</p>
                  </div>
                  <Button variant="outline" size="sm" className="px-2 h-7 text-xs">Invite</Button>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 text-brand-purple">View All Matches</Button>
          </DashboardCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
