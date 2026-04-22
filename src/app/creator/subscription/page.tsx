"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";

// Import local page components
import { PlanCard } from "@/components/subscription/PlanCard";
import { PaymentMethodCard } from "@/components/subscription/PaymentMethodCard";
import { BillingSummaryCard } from "@/components/subscription/BillingSummaryCard";
import { PaymentHistoryTable } from "@/components/subscription/PaymentHistoryTable";
import { AutoRenewToggle } from "@/components/subscription/AutoRenewToggle";
import { PaymentModal } from "@/components/subscription/PaymentModal";

export default function CreatorSubscriptionPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPlan, setCurrentPlan] = useState("Pro");

  const plans = [
    {
      name: "Starter",
      price: "₹3,999",
      hours: 8,
      features: ["Editing Access", "Ideal for Beginners"],
    },
    {
      name: "Pro",
      price: "₹7,999",
      hours: 20,
      features: ["Audio Mixing Support", "Brand-Ready Reviews", "Community Access"],
    },
    {
      name: "Elite",
      price: "₹14,999",
      hours: 999, // Conceptually unlimited
      features: ["Unlimited Access", "Dedicated Editing Setup", "Priority Brand Pitching"],
    }
  ];

  const handlePayNow = () => {
    setIsModalOpen(true);
  };

  return (
    <DashboardLayout allowedRole="creator">
      <PageHeader 
        title="Subscription" 
        description="Manage your billing cycle, payment methods, and studio hours." 
      />

      <div className="mb-10">
        <h2 className="text-xl font-heading font-bold text-white mb-6">Available Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <PlanCard 
              key={plan.name}
              name={plan.name}
              price={plan.price}
              hours={plan.hours}
              features={plan.features}
              currentPlan={currentPlan}
              onSelect={() => {
                if (plan.name !== currentPlan) {
                  // Basic mock update action
                  setIsModalOpen(true);
                  setCurrentPlan(plan.name);
                }
              }}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Payments & Settings */}
        <div className="lg:col-span-2 space-y-8">
          <PaymentMethodCard />
          <AutoRenewToggle />
        </div>

        {/* Right Column: Billing Summary */}
        <div className="lg:col-span-1 border-l border-dark-border/50 lg:pl-8">
          <div className="sticky top-24">
            <BillingSummaryCard 
              planPrice={7999}
              taxAmount={999}
              discount={0}
              renewalDate="Nov 25, 2024"
              onPayNow={handlePayNow}
            />
          </div>
        </div>
      </div>

      {/* Full Width Bottom: Payment History */}
      <PaymentHistoryTable />

      {/* Success Modal */}
      <PaymentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

    </DashboardLayout>
  );
}
