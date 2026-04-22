"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useAuth } from "@/lib/contexts/AuthContext";
import { StatsCard } from "@/components/ui/StatsCard";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Badge } from "@/components/ui/Badge";
import { earningStats, upcomingBookings, editingTasks } from "@/lib/data/mockData";
import { DollarSign, Clock, Calendar, Users, TrendingUp } from "lucide-react";

export default function CreatorDashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout allowedRole="creator">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-white tracking-tight">
          Welcome back, {user?.name?.split(" ")[0]}!
        </h1>
        <p className="text-gray-400 mt-1">Here's what's happening with your content today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard 
          title="Monthly Earnings" 
          value="₹4,250" 
          icon={DollarSign} 
          trend={{ value: 12.5, isPositive: true }} 
        />
        <StatsCard 
          title="Studio Hours Left" 
          value="18" 
          icon={Clock} 
        />
        <StatsCard 
          title="Upcoming Bookings" 
          value="3" 
          icon={Calendar} 
        />
        <StatsCard 
          title="New Collab Invites" 
          value="5" 
          icon={Users} 
          trend={{ value: 2, isPositive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          <DashboardCard title="Upcoming Bookings">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-dark-bg/50">
                  <tr>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Time</th>
                    <th className="px-4 py-3">Studio</th>
                    <th className="px-4 py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {upcomingBookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-dark-border last:border-0">
                      <td className="px-4 py-4 text-white font-medium">{booking.date}</td>
                      <td className="px-4 py-4 text-gray-400">{booking.time}</td>
                      <td className="px-4 py-4 text-gray-400">{booking.studio}</td>
                      <td className="px-4 py-4 text-right">
                        <Badge variant={booking.status === "Confirmed" ? "success" : "warning"}>
                          {booking.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardCard>

          <DashboardCard title="Earnings Overview">
            <div className="h-64 flex items-end justify-between gap-2 mt-4 pt-4 border-t border-dark-border border-dashed">
              {earningStats.map((stat) => (
                <div key={stat.name} className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-full bg-brand-purple/20 rounded-t-sm rounded-b-md relative group flex justify-center pb-2">
                    <div 
                      className="absolute bottom-0 w-full bg-gradient-to-t from-brand-purple to-brand-pink rounded-md transition-all duration-500 group-hover:opacity-90"
                      style={{ height: `${(stat.earnings / 1000) * 100}%`, minHeight: '10%' }}
                    ></div>
                    {/* Tooltip */}
                    <span className="absolute -top-8 bg-dark-surface px-2 py-1 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 w-max pointer-events-none shadow-lg border border-dark-border">
                      ₹{stat.earnings}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{stat.name}</span>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        {/* Side Column */}
        <div className="space-y-6">
          <DashboardCard title="Active Subscription">
            <div className="p-4 rounded-xl bg-gradient-to-br from-brand-purple/20 to-brand-pink/10 border border-brand-purple/30">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-white text-lg">Pro Creator</h4>
                  <p className="text-sm text-brand-pink">Renews Nov 25</p>
                </div>
                <Badge variant="info">Active</Badge>
              </div>
              <p className="text-sm text-gray-300 mb-4">
                You have used 2 hours of your 20-hour monthly allowance.
              </p>
              <div className="w-full bg-dark-bg rounded-full h-2 mb-1">
                <div className="bg-brand-purple h-2 rounded-full w-[10%]"></div>
              </div>
              <p className="text-xs text-right text-gray-500">10% Used</p>
            </div>
          </DashboardCard>

          <DashboardCard title="Recent Editing Requests">
            <div className="space-y-4">
              {editingTasks.map((task) => (
                <div key={task.id} className="p-3 rounded-lg border border-dark-border bg-dark-bg/50 flex justify-between items-center">
                  <div>
                    <h5 className="text-sm font-medium text-white">{task.title}</h5>
                    <p className="text-xs text-gray-400 mt-1">Due: {task.due}</p>
                  </div>
                  <Badge variant={task.status === "Completed" ? "success" : task.status === "In Progress" ? "info" : "default"}>
                    {task.status}
                  </Badge>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
