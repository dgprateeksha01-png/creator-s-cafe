"use client";

import React from "react";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Button } from "@/components/ui/Button";


interface BillingSummaryProps {
  planPrice: number;
  taxAmount: number;
  discount?: number;
  renewalDate: string;
  onPayNow: () => void;
}

export function BillingSummaryCard({ planPrice, taxAmount, discount = 0, renewalDate, onPayNow }: BillingSummaryProps) {
  const total = planPrice + taxAmount - discount;

  // Format currency
  const formatCurrency = (amt: number) => `₹${amt.toLocaleString('en-IN')}`;

  return (
    <DashboardCard title="Billing Summary">
      <div className="space-y-4 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Selected Plan</span>
          <span className="text-white font-medium">{formatCurrency(planPrice)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">GST / Tax (18%)</span>
          <span className="text-white font-medium">{formatCurrency(taxAmount)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-brand-pink">Discount Applied</span>
            <span className="text-brand-pink font-medium">-{formatCurrency(discount)}</span>
          </div>
        )}
        
        <div className="h-px bg-dark-border w-full my-4"></div>
        
        <div className="flex justify-between items-end">
          <div>
            <span className="block text-gray-400 text-sm mb-1">Total Amount</span>
            <span className="block text-xs text-brand-purple">Next Renewal: {renewalDate}</span>
          </div>
          <span className="text-2xl font-bold font-heading text-white">{formatCurrency(total)}</span>
        </div>
      </div>

      <Button variant="primary" className="w-full" onClick={onPayNow}>
        Pay Now
      </Button>
    </DashboardCard>
  );
}
