"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/contexts/AuthContext";
import { Coffee, LayoutDashboard, User, CreditCard, Calendar, Video, Briefcase, FileEdit, Users, DollarSign, Activity, Settings, PieChart, Shield, CalendarCheck } from "lucide-react";
import { clsx } from "clsx";

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  if (!user) return null;

  const roleNavItems = {
    creator: [
      { name: "Dashboard", href: "/creator/dashboard", icon: LayoutDashboard },
      { name: "Profile", href: "/creator/profile", icon: User },
      { name: "Subscription", href: "/creator/subscription", icon: CreditCard },
      { name: "Book Studio", href: "/creator/book-studio", icon: Calendar },
      { name: "My Bookings", href: "/creator/bookings", icon: CalendarCheck },
      { name: "Projects", href: "/creator/projects", icon: Briefcase },
      { name: "Editing Requests", href: "/creator/editing", icon: FileEdit },
      { name: "Collaborations", href: "/creator/collaborations", icon: Users },
      { name: "Earnings", href: "/creator/earnings", icon: DollarSign },
      { name: "Settings", href: "/creator/settings", icon: Settings },
    ],
    brand: [
      { name: "Dashboard", href: "/brand/dashboard", icon: LayoutDashboard },
      { name: "Brand Profile", href: "/brand/profile", icon: User },
      { name: "Create Campaign", href: "/brand/create-campaign", icon: Briefcase },
      { name: "My Campaigns", href: "/brand/campaigns", icon: PieChart },
      { name: "Find Creators", href: "/brand/creators", icon: Users },
      { name: "Collaborations", href: "/brand/collaborations", icon: Users },
      { name: "Analytics", href: "/brand/analytics", icon: Activity },
      { name: "Payments", href: "/brand/payments", icon: CreditCard },
      { name: "Settings", href: "/brand/settings", icon: Settings },
    ],
    admin: [
      { name: "Dashboard", href: "/admin/dashboard", icon: Shield },
      { name: "Users", href: "/admin/users", icon: Users },
      { name: "Creators", href: "/admin/creators", icon: Users },
      { name: "Brands", href: "/admin/brands", icon: Briefcase },
      { name: "Bookings", href: "/admin/bookings", icon: Calendar },
      { name: "Campaigns", href: "/admin/campaigns", icon: PieChart },
      { name: "Payments", href: "/admin/payments", icon: DollarSign },
      { name: "Reports", href: "/admin/reports", icon: Activity },
      { name: "Analytics", href: "/admin/analytics", icon: Activity },
      { name: "Settings", href: "/admin/settings", icon: Settings },
    ],
    staff: [
      { name: "Dashboard", href: "/staff/dashboard", icon: LayoutDashboard },
      { name: "Schedule", href: "/staff/schedule", icon: Calendar },
      { name: "Today's Sessions", href: "/staff/sessions", icon: CalendarCheck },
      { name: "Preparation", href: "/staff/preparation", icon: Video },
      { name: "Support", href: "/staff/support", icon: Users },
      { name: "Editing Tasks", href: "/staff/editing", icon: FileEdit },
      { name: "Uploads", href: "/staff/uploads", icon: Briefcase },
      { name: "Settings", href: "/staff/settings", icon: Settings },
    ],
  };

  const navItems = roleNavItems[user.role as keyof typeof roleNavItems] || [];

  return (
    <aside className="w-64 border-r border-dark-border bg-dark-bg/50 backdrop-blur-md hidden lg:flex flex-col h-screen sticky top-0">
      <div className="h-16 flex items-center px-6 border-b border-dark-border">
        <Link href="/" className="flex items-center gap-2 text-white font-heading font-bold text-xl">
          <Coffee className="w-6 h-6 text-brand-purple" />
          <span className="text-gradient">Creators Café</span>
        </Link>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        <div className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          MENU
        </div>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm font-medium",
                isActive
                  ? "bg-brand-purple/10 text-brand-purple"
                  : "text-gray-400 hover:text-white hover:bg-dark-surface-hover"
              )}
            >
              <item.icon className={clsx("w-5 h-5", isActive ? "text-brand-purple" : "text-gray-500")} />
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-dark-border">
        <div className="glass-panel p-4 rounded-xl text-center">
          <p className="text-xs text-gray-400 mb-2">Need Help?</p>
          <button className="w-full text-xs font-medium bg-dark-bg border border-dark-border py-1.5 rounded-lg hover:border-brand-purple/50 transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </aside>
  );
}
