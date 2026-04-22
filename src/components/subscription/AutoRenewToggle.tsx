"use client";

import React, { useState } from "react";
import { DashboardCard } from "@/components/ui/DashboardCard";

export function AutoRenewToggle() {
  const [isAutoRenew, setIsAutoRenew] = useState(true);

  return (
    <DashboardCard title="Auto Renew">
      <div className="flex items-center justify-between">
        <label htmlFor="auto-renew" className="flex flex-col cursor-pointer">
          <span className="text-sm font-medium text-white mb-1">Automatically renew subscription</span>
          <span className="text-xs text-gray-500 max-w-xs">
            Disable to prevent automatic charges. You will lose access to studio hours if your plan expires.
          </span>
        </label>
        
        <div 
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${isAutoRenew ? 'bg-brand-purple' : 'bg-gray-700'}`}
          onClick={() => setIsAutoRenew(!isAutoRenew)}
        >
          <span 
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isAutoRenew ? 'translate-x-6' : 'translate-x-1'}`} 
          />
        </div>
      </div>
    </DashboardCard>
  );
}
