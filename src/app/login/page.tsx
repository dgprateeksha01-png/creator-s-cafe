"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Coffee, ArrowRight } from "lucide-react";
import { useAuth, Role } from "@/lib/contexts/AuthContext";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();

  const handleDemoLogin = (role: Role) => {
    login(`${role}@demo.com`, role);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Basic mock inference of role from email or default to creator
      let inferredRole: Role = "creator";
      if (email.includes("brand")) inferredRole = "brand";
      if (email.includes("admin")) inferredRole = "admin";
      if (email.includes("staff")) inferredRole = "staff";
      login(email, inferredRole);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-purple/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-blue/10 blur-[120px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center flex-col items-center">
          <Link href="/" className="flex items-center gap-2 mb-6 cursor-pointer">
            <Coffee className="w-10 h-10 text-brand-purple" />
            <span className="text-3xl font-heading font-bold text-gradient">Creators Café</span>
          </Link>
          <h2 className="text-center text-2xl font-bold font-heading text-white tracking-tight">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            Or{" "}
            <Link href="/signup" className="font-medium text-brand-purple hover:text-brand-pink transition-colors">
              create a new account
            </Link>
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="glass-panel py-8 px-4 sm:rounded-2xl sm:px-10">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-300">
                  Email address
                </label>
                <div className="mt-1">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="appearance-none block w-full px-3 py-2 border border-dark-border rounded-lg shadow-sm bg-dark-surface placeholder-gray-500 text-white focus:outline-none focus:ring-brand-purple focus:border-brand-purple sm:text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300">
                  Password
                </label>
                <div className="mt-1">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="appearance-none block w-full px-3 py-2 border border-dark-border rounded-lg shadow-sm bg-dark-surface placeholder-gray-500 text-white focus:outline-none focus:ring-brand-purple focus:border-brand-purple sm:text-sm transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-brand-purple focus:ring-brand-purple border-dark-border rounded bg-dark-surface"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-brand-purple hover:text-brand-pink transition-colors">
                    Forgot your password?
                  </a>
                </div>
              </div>

              <div>
                <Button type="submit" className="w-full">
                  Sign in
                </Button>
              </div>
            </form>

            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-dark-border" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-dark-surface text-gray-400">Quick Demo Login</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button variant="outline" size="sm" onClick={() => handleDemoLogin("creator")}>Creator</Button>
                <Button variant="outline" size="sm" onClick={() => handleDemoLogin("brand")}>Brand</Button>
                <Button variant="outline" size="sm" onClick={() => handleDemoLogin("admin")}>Admin</Button>
                <Button variant="outline" size="sm" onClick={() => handleDemoLogin("staff")}>Staff / Editor</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
