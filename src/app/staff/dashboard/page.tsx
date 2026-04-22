"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatsCard } from "@/components/ui/StatsCard";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Badge } from "@/components/ui/Badge";
import { upcomingBookings, editingTasks } from "@/lib/data/mockData";
import { CalendarCheck, FileEdit, RadioReceiver, Video } from "lucide-react";

export default function StaffDashboard() {
  return (
    <DashboardLayout allowedRole="staff">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-white tracking-tight">
            Studio Operations
          </h1>
          <p className="text-gray-400 mt-1">Manage today's sessions, equipment, and editing tasks.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard title="Today's Sessions" value="8" icon={CalendarCheck} />
        <StatsCard title="Pending Edits" value="12" icon={FileEdit} trend={{ value: 2, isPositive: false }} />
        <StatsCard title="Equipment OK" value="42/45" icon={Video} />
        <StatsCard title="Active Streams" value="2" icon={RadioReceiver} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="Today's Bookings">
          <div className="space-y-4">
            {upcomingBookings.map((booking) => (
              <div key={booking.id} className="p-4 border border-dark-border rounded-xl bg-dark-bg/50 flex justify-between items-center space-x-4">
                <div>
                  <h4 className="font-semibold text-white">{booking.studio}</h4>
                  <p className="text-sm text-gray-400 mt-1">{booking.time}</p>
                </div>
                <div className="text-right">
                  <Badge variant={booking.status === "Confirmed" ? "success" : "warning"}>
                    {booking.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard title="Editing Tasks">
          <div className="space-y-4">
            {editingTasks.map((task) => (
              <div key={task.id} className="p-4 border border-dark-border rounded-xl bg-dark-bg/50">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-white">{task.title}</h4>
                  <Badge variant={
                    task.status === "Completed" ? "success" : 
                    task.status === "In Progress" ? "info" : "default"
                  }>{task.status}</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Creator: {task.creator}</span>
                  <span className="text-gray-400">Due: {task.due}</span>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>

    </DashboardLayout>
  );
}
