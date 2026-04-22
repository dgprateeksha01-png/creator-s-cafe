"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { useAuth } from "@/lib/contexts/AuthContext";
import { Button } from "@/components/ui/Button";
import { Camera, Mail, Link, Globe } from "lucide-react";

export default function CreatorProfilePage() {
  const { user } = useAuth();

  return (
    <DashboardLayout allowedRole="creator">
      <PageHeader title="My Profile" description="Manage your public brand identity." />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <DashboardCard>
            <div className="flex flex-col items-center text-center pb-4 border-b border-dark-border">
              <div className="relative mb-4">
                <img src={user?.avatar} alt="Profile" className="w-24 h-24 rounded-full border-4 border-dark-bg bg-dark-surface" />
                <button className="absolute bottom-0 right-0 bg-brand-purple p-2 rounded-full border-2 border-dark-bg hover:bg-brand-pink transition-colors">
                  <Camera className="w-4 h-4 text-white" />
                </button>
              </div>
              <h2 className="text-xl font-heading font-bold text-white">{user?.name}</h2>
              <p className="text-brand-purple text-sm font-medium">Tech & Lifestyle Creator</p>
            </div>
            <div className="pt-4 space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-4 h-4" />
                <span>{user?.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Link className="w-4 h-4" />
                <span>Instagram: @creator_handle</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Globe className="w-4 h-4" />
                <span>Twitter: @creator_handle</span>
              </div>
            </div>
          </DashboardCard>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <DashboardCard title="Edit Profile Details">
            <form className="space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-300">Display Name</label>
                  <input type="text" defaultValue={user?.name} className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300">Category / Niche</label>
                  <select className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm">
                    <option>Tech & Lifestyle</option>
                    <option>Gaming</option>
                    <option>Fitness</option>
                    <option>Comedy</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300">Bio</label>
                <textarea rows={4} className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm" defaultValue="I make cool videos about tech and life!"></textarea>
              </div>
              <Button>Save Profile</Button>
            </form>
          </DashboardCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
