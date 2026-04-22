"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatsCard } from "@/components/ui/StatsCard";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { earningStats } from "@/lib/data/mockData";
import { DollarSign, ArrowUpRight, Clock } from "lucide-react";
import { DataTable, Column } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";

export default function CreatorEarningsPage() {
  const columns: Column<any>[] = [
    { header: "Date", accessor: "date" },
    { header: "Description", accessor: "description" },
    { header: "Amount", accessor: (row: any) => <span className="font-medium text-white">{row.amount}</span> },
    { header: "Status", accessor: (row: any) => <Badge variant={row.status === "Paid" ? "success" : "warning"}>{row.status}</Badge> }
  ];

  const genericData = [
    { date: "Oct 24, 2023", description: "Neon Nights Campaign Payout", amount: "₹1,500.00", status: "Paid" },
    { date: "Oct 20, 2023", description: "Studio Booking Refund", amount: "₹45.00", status: "Paid" },
    { date: "Oct 15, 2023", description: "Tech Review Q4 Upfront", amount: "₹4,250.00", status: "Pending" },
  ];

  return (
    <DashboardLayout allowedRole="creator">
      <PageHeader 
        title="Earnings & Payouts" 
        description="Track your revenue and manage your payout methods." 
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard title="Available Balance" value="₹4,250.00" icon={DollarSign} trend={{value: 12, isPositive: true}} />
        <StatsCard title="Pending Review" value="₹1,500.00" icon={Clock} />
        <StatsCard title="Total Earned (YTD)" value="₹24,800.00" icon={ArrowUpRight} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <DashboardCard title="Revenue Trend" className="lg:col-span-2">
          <div className="h-64 flex items-end justify-between gap-2 mt-4">
            {earningStats.map((stat) => (
              <div key={stat.name} className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-brand-purple/20 rounded-t-sm rounded-b-md relative group flex justify-center pb-2">
                  <div 
                    className="absolute bottom-0 w-full bg-gradient-to-t from-brand-purple to-brand-blue rounded-md transition-all duration-500"
                    style={{ height: `${(stat.earnings / 1000) * 100}%`, minHeight: '10%' }}
                  ></div>
                </div>
                <span className="text-xs text-gray-500">{stat.name}</span>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard title="Payout Methods">
          <div className="flex flex-col gap-4 mt-2">
            <div className="flex items-center justify-between p-4 border border-brand-purple/50 rounded-xl bg-brand-purple/10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-dark-bg rounded-lg flex items-center justify-center border border-dark-border">
                  <span className="text-brand-purple font-bold text-xs">UPI</span>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">creator@icici</p>
                  <p className="text-brand-pink text-xs">Primary Method</p>
                </div>
              </div>
              <Badge variant="success">Active</Badge>
            </div>

            <div className="flex items-center justify-between p-4 border border-dark-border rounded-xl bg-dark-bg/50">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-dark-surface rounded-lg flex items-center justify-center border border-dark-border">
                  <span className="text-gray-400 font-bold text-xs">BANK</span>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">HDFC Bank •••• 1234</p>
                  <p className="text-gray-500 text-xs">Processing time: 2-3 Days</p>
                </div>
              </div>
            </div>

            <button className="text-brand-purple text-sm mt-2 hover:text-brand-pink transition-colors font-medium text-left">
              + Add new payment method
            </button>
          </div>
        </DashboardCard>
      </div>

      <DataTable title="Transaction History" columns={columns} data={genericData} />

    </DashboardLayout>
  );
}
