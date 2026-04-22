"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Button } from "@/components/ui/Button";

export default function BookStudioPage() {
  return (
    <DashboardLayout allowedRole="creator">
      <PageHeader title="Book Studio" description="Reserve time in our premium creative spaces." />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <DashboardCard title="Reservation Details">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300">Select Studio Type</label>
              <select className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple">
                <option>Podcast Studio A (Audio + Video)</option>
                <option>Podcast Studio B (Audio Only)</option>
                <option>Photography Studio</option>
                <option>Vlog / Greenscreen Room</option>
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300">Date</label>
                <input type="date" className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300">Duration (Hours)</label>
                <input type="number" min="1" max="8" defaultValue="2" className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300">Additional Services</label>
              <div className="mt-2 space-y-2">
                <label className="flex items-center gap-2 text-sm text-gray-400">
                  <input type="checkbox" className="rounded bg-dark-surface border-dark-border text-brand-purple focus:ring-brand-purple" />
                  Live Audio Engineer (+1hr deduction)
                </label>
                <label className="flex items-center gap-2 text-sm text-gray-400">
                  <input type="checkbox" className="rounded bg-dark-surface border-dark-border text-brand-purple focus:ring-brand-purple" />
                  On-site Videographer (+2hr deduction)
                </label>
              </div>
            </div>
            
            <Button className="w-full">Confirm Booking</Button>
          </form>
        </DashboardCard>

        <DashboardCard title="Available Slots Today">
          <div className="space-y-3">
            {[ "10:00 AM - 12:00 PM", "1:00 PM - 3:00 PM", "4:30 PM - 6:30 PM", "7:00 PM - 9:00 PM" ].map((slot, i) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-lg border border-dark-border bg-dark-surface/50 hover:border-brand-purple/50 transition-colors cursor-pointer">
                <span className="text-gray-300 font-medium">{slot}</span>
                <Button variant="ghost" size="sm">Select</Button>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
    </DashboardLayout>
  );
}
