"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Button } from "@/components/ui/Button";
import { Star, Users, ArrowUpRight } from "lucide-react";

export default function BrandCreatorsPage() {
  return (
    <DashboardLayout allowedRole="brand">
      <PageHeader 
        title="Find Creators" 
        description="Discover and invite top talent to your campaigns." 
      />

      {/* Filter Bar */}
      <DashboardCard className="mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <input type="text" placeholder="Search by name or keyword..." className="flex-1 px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple text-sm" />
          <select className="px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple text-sm md:w-48">
            <option>All Niches</option>
            <option>Tech</option>
            <option>Lifestyle</option>
          </select>
          <select className="px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple text-sm md:w-48">
            <option>Any Audience Size</option>
            <option>10k - 50k</option>
            <option>50k - 250k</option>
            <option>250k+</option>
          </select>
          <Button>Search</Button>
        </div>
      </DashboardCard>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <DashboardCard key={i} className="flex flex-col h-full hover:border-brand-purple/50 transition-colors cursor-pointer group">
            <div className="flex items-start gap-4 mb-4">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=brand_creator_${i}`} className="w-16 h-16 rounded-full border border-dark-border bg-dark-bg" alt="avatar" />
              <div>
                <h3 className="font-semibold text-white group-hover:text-brand-purple transition-colors">Alex Morgan</h3>
                <p className="text-xs text-brand-pink font-medium">Tech & Setup Reviews</p>
                <div className="flex items-center gap-1 text-xs text-yellow-500 mt-1">
                  <Star className="w-3 h-3 fill-current" />
                  <span>4.9 (12 reviews)</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-6">
              <div className="bg-dark-bg p-2 rounded flex flex-col items-center">
                <Users className="w-4 h-4 text-gray-400 mb-1" />
                <span className="font-semibold text-white text-sm">145K</span>
                <span className="text-[10px] text-gray-500 uppercase">Followers</span>
              </div>
              <div className="bg-dark-bg p-2 rounded flex flex-col items-center">
                <ArrowUpRight className="w-4 h-4 text-gray-400 mb-1" />
                <span className="font-semibold text-white text-sm">8.2%</span>
                <span className="text-[10px] text-gray-500 uppercase">Engagement</span>
              </div>
            </div>

            <Button className="w-full mt-auto" variant="secondary">Invite to Campaign</Button>
          </DashboardCard>
        ))}
      </div>
    </DashboardLayout>
  );
}
