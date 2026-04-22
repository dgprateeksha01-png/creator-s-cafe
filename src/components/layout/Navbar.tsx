"use client";

import React from "react";
import { useAuth } from "@/lib/contexts/AuthContext";
import { Button } from "../ui/Button";
import { Bell, Search, Coffee } from "lucide-react";
import Link from "next/link";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="h-16 border-b border-dark-border bg-dark-bg/80 backdrop-blur-md sticky top-0 z-40">
      <div className="flex items-center justify-between h-full px-6">
        <div className="flex items-center gap-2">
          {/* Logo only visible on mobile or if not in dashboard layout, but here we can just show search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-dark-surface border border-dark-border rounded-full pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple w-64 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-pink rounded-full"></span>
          </button>
          
          {user ? (
            <div className="flex items-center gap-3 pl-4 border-l border-dark-border">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium leading-none">{user.name}</p>
                <p className="text-xs text-gray-400 mt-1 capitalize">{user.role}</p>
              </div>
              <img
                src={user.avatar}
                alt="Profile"
                className="w-8 h-8 rounded-full border border-dark-border bg-dark-surface"
              />
              <Button variant="ghost" size="sm" onClick={logout} className="ml-2 px-2">
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
