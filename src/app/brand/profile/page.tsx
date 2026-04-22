"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { useAuth } from "@/lib/contexts/AuthContext";
import { Button } from "@/components/ui/Button";

export default function BrandProfilePage() {
  const { user } = useAuth();

  return (
    <DashboardLayout allowedRole="brand">
      <PageHeader title="Brand Profile" description="Manage your company details and public profile." />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <DashboardCard>
            <div className="flex flex-col items-center pb-4">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center text-3xl font-bold mb-4 shadow-lg shadow-brand-blue/20">
                {user?.name?.charAt(0) || "B"}
              </div>
              <h2 className="text-xl font-heading font-bold text-white">{user?.name}</h2>
              <p className="text-gray-400 text-sm mt-1">{user?.email}</p>
              <Badge variant="info" className="mt-3">Verified Brand</Badge>
            </div>
          </DashboardCard>
        </div>

        <div className="lg:col-span-2">
          <DashboardCard title="Company Information">
            <form className="space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-300">Company Name</label>
                  <input type="text" defaultValue={user?.name} className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300">Industry Sector</label>
                  <select className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm">
                    <option>Technology</option>
                    <option>Fashion & Apparel</option>
                    <option>Food & Beverage</option>
                    <option>Gaming</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300">Website URL</label>
                <input type="url" placeholder="https://" className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300">Company Bio</label>
                <textarea rows={4} className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple sm:text-sm" placeholder="Tell creators what your brand is all about..."></textarea>
              </div>
              <Button>Save Profile</Button>
            </form>
          </DashboardCard>
        </div>
      </div>
    </DashboardLayout>
  );
}

function Badge({ children, variant, className }: any) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${variant === 'info' ? 'bg-blue-500/10 text-brand-blue border border-blue-500/20' : ''} ${className}`}>{children}</span>;
}
