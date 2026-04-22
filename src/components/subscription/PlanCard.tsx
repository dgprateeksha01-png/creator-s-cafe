"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Zap } from "lucide-react";

interface PlanCardProps {
  name: string;
  price: string;
  hours: number;
  features: string[];
  currentPlan?: string;
  onSelect: () => void;
}

export function PlanCard({ name, price, hours, features, currentPlan, onSelect }: PlanCardProps) {
  const isCurrent = currentPlan === name;
  const isStarter = name === "Starter";
  const isElite = name === "Elite";

  // Mock logic to determine if this is an upgrade or downgrade relative to current
  const actionText = isCurrent ? "Current Plan" : isStarter ? "Downgrade" : "Upgrade";

  return (
    <DashboardCard className={`relative flex flex-col h-full ${isCurrent ? 'border-brand-purple shadow-[0_0_15px_rgba(139,92,246,0.15)] md:-translate-y-2' : 'hover:border-dark-border/80'}`}>
      {isCurrent && (
         <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-purple text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
           Current
         </div>
      )}
      
      <div className="mb-6 mt-2">
        <h3 className="text-xl font-semibold text-gray-300 mb-2">{name}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-heading font-bold text-white">{price}</span>
          <span className="text-gray-500">/mo</span>
        </div>
      </div>
      
      <ul className="space-y-3 mb-8 flex-1">
        <li className="flex items-center gap-3 text-sm text-gray-300">
          <Zap className="w-4 h-4 text-brand-pink shrink-0" />
          <span>{hours} Studio Hours</span>
        </li>
        {features.map((feature, j) => (
          <li key={j} className="flex items-center gap-3 text-sm text-gray-300">
            <Zap className="w-4 h-4 text-brand-pink shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Button 
        variant={isCurrent ? "outline" : isElite ? "primary" : "secondary"} 
        className="w-full mt-auto" 
        disabled={isCurrent}
        onClick={onSelect}
      >
        {actionText}
      </Button>
    </DashboardCard>
  );
}
