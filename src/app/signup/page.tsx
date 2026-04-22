"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Coffee } from "lucide-react";
import { useAuth, Role } from "@/lib/contexts/AuthContext";
import { Button } from "@/components/ui/Button";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "creator" as Role,
  });
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && formData.password === formData.confirmPassword) {
      login(formData.email, formData.role);
    } else {
      alert("Passwords do not match or missing fields.");
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-pink/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-purple/10 blur-[120px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center flex-col items-center">
          <Link href="/" className="flex items-center gap-2 mb-6 cursor-pointer">
            <Coffee className="w-10 h-10 text-brand-purple" />
            <span className="text-3xl font-heading font-bold text-gradient">Creators Café</span>
          </Link>
          <h2 className="text-center text-2xl font-bold font-heading text-white tracking-tight">
            Create an account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-brand-purple hover:text-brand-pink transition-colors">
              Sign in
            </Link>
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="glass-panel py-8 px-4 sm:rounded-2xl sm:px-10">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-300">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:outline-none focus:ring-brand-purple focus:border-brand-purple sm:text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300">Email address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:outline-none focus:ring-brand-purple focus:border-brand-purple sm:text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300">Role</label>
                <select
                  value={formData.role || "creator"}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as Role })}
                  className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:outline-none focus:ring-brand-purple focus:border-brand-purple sm:text-sm"
                >
                  <option value="creator">Creator</option>
                  <option value="brand">Brand</option>
                  <option value="admin">System Admin</option>
                  <option value="staff">Studio Staff</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300">Password</label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:outline-none focus:ring-brand-purple focus:border-brand-purple sm:text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300">Confirm Password</label>
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="mt-1 block w-full px-3 py-2 border border-dark-border rounded-lg bg-dark-surface text-white focus:outline-none focus:ring-brand-purple focus:border-brand-purple sm:text-sm"
                />
              </div>

              <div className="pt-2">
                <Button type="submit" className="w-full">
                  Sign up
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
