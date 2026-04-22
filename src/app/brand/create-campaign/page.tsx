"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Button } from "@/components/ui/Button";

export default function CreateCampaignPage() {
  return (
    <DashboardLayout allowedRole="brand">
      <PageHeader title="Create Campaign" description="Launch a new sponsorship opportunity for creators." />
      
      <DashboardCard className="max-w-4xl mx-auto">
        <form className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-dark-border pb-2">1. Campaign Basics</h3>
            <div>
              <label className="block text-sm font-medium text-gray-300">Campaign Title</label>
              <input type="text" placeholder="e.g. Summer Fitness Gear Launch" className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">Campaign Description</label>
              <textarea rows={4} placeholder="Describe the goal of this campaign and what you're looking for..." className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm"></textarea>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300">Total Budget (₹)</label>
                <input type="number" placeholder="5000" className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300">Timeline Deadline</label>
                <input type="date" className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-dark-border pb-2">2. Creator Requirements</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300">Target Niche</label>
                <select className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm">
                  <option>Any Niche</option>
                  <option>Technology</option>
                  <option>Lifestyle</option>
                  <option>Gaming</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300">Minimum Follower Size</label>
                <select className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm">
                  <option>{"No minimum (Nano)"}</option>
                  <option>{"10,000+ (Micro)"}</option>
                  <option>{"100,000+ (Macro)"}</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">Required Deliverables</label>
              <input type="text" placeholder="e.g. 1 YouTube Integration (60s), 2 Instagram Reels" className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm" />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-dark-border">
            <Button type="button" variant="ghost" className="mr-4">Save Draft</Button>
            <Button type="submit">Publish Campaign</Button>
          </div>
        </form>
      </DashboardCard>
    </DashboardLayout>
  );
}
