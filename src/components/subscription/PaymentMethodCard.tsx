"use client";

import React from "react";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CreditCard, Smartphone } from "lucide-react";

export function PaymentMethodCard() {
  return (
    <DashboardCard title="Payment Method">
      <div className="space-y-4">
        {/* Visa Method */}
        <div className="flex items-center justify-between p-4 border border-brand-purple/50 rounded-xl bg-brand-purple/10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-dark-bg rounded-lg flex items-center justify-center border border-dark-border">
               <CreditCard className="w-5 h-5 text-brand-purple" />
            </div>
            <div>
              <p className="text-white font-medium text-sm">Visa ending in 4242</p>
              <p className="text-gray-400 text-xs">Expires 12/25</p>
            </div>
          </div>
          <Badge variant="success">Primary</Badge>
        </div>

        {/* UPI Method */}
        <div className="flex items-center justify-between p-4 border border-dark-border rounded-xl bg-dark-bg/50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-dark-surface rounded-lg flex items-center justify-center border border-dark-border">
               <Smartphone className="w-5 h-5 text-gray-400" />
            </div>
            <div>
              <p className="text-white font-medium text-sm">user@upi</p>
              <p className="text-gray-500 text-xs">Backup Method</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="outline" className="flex-1 text-sm">Change Method</Button>
          <Button variant="secondary" className="flex-1 text-sm">+ Add New Method</Button>
        </div>
      </div>
    </DashboardCard>
  );
}
