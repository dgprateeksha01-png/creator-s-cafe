import React from "react";
import { DashboardCard } from "./DashboardCard";
import { Button } from "./Button";

export function SettingsForm() {
  return (
    <div className="space-y-6 max-w-3xl">
      <DashboardCard title="Account Settings" description="Update your personal information and preferences.">
        <form className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300">First Name</label>
              <input type="text" className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple focus:border-brand-purple sm:text-sm" placeholder="John" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">Last Name</label>
              <input type="text" className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple focus:border-brand-purple sm:text-sm" placeholder="Doe" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">Email Address</label>
            <input type="email" className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple focus:border-brand-purple sm:text-sm" placeholder="john@example.com" />
          </div>
          <Button type="button">Save Changes</Button>
        </form>
      </DashboardCard>

      <DashboardCard title="Security" description="Manage your password and security settings.">
        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300">Current Password</label>
            <input type="password" className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple focus:border-brand-purple sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">New Password</label>
            <input type="password" className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:ring-brand-purple focus:border-brand-purple sm:text-sm" />
          </div>
          <Button type="button" variant="outline">Update Password</Button>
        </form>
      </DashboardCard>
    </div>
  );
}
