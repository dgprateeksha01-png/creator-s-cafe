import React from "react";
import { DashboardCard } from "./DashboardCard";
import { type LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export function StatsCard({ title, value, icon: Icon, trend, className }: StatsCardProps) {
  return (
    <DashboardCard className={className}>
      <div className="flex items-center justify-between mt-4">
        <div>
          <p className="text-sm font-medium text-gray-400">{title}</p>
          <h4 className="text-3xl font-heading font-bold mt-1 text-white">
            {value}
          </h4>
        </div>
        <div className="p-3 bg-brand-purple/10 rounded-lg border border-brand-purple/20">
          <Icon className="w-6 h-6 text-brand-purple" />
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center text-sm">
          <span
            className={`font-medium ${
              trend.isPositive ? "text-green-400" : "text-red-400"
            }`}
          >
            {trend.isPositive ? "+" : "-"}
            {Math.abs(trend.value)}%
          </span>
          <span className="text-gray-500 ml-2">from last month</span>
        </div>
      )}
    </DashboardCard>
  );
}
