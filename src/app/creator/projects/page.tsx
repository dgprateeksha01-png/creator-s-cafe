"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { Button } from "@/components/ui/Button";
import { FileVideo, Upload, Plus } from "lucide-react";

export default function CreatorProjectsPage() {
  return (
    <DashboardLayout allowedRole="creator">
      <PageHeader 
        title="Content Projects" 
        description="Organize your video and audio production files." 
        action={<Button><Plus className="w-4 h-4 mr-2" /> New Project</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[1, 2, 3].map((i) => (
          <DashboardCard key={i}>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-brand-purple/10 rounded-lg">
                <FileVideo className="w-6 h-6 text-brand-purple" />
              </div>
              <span className="text-xs font-medium text-gray-500">Updated 2d ago</span>
            </div>
            <h3 className="font-semibold text-lg text-white mb-1">Podcast Episode {40 + i}</h3>
            <p className="text-sm text-gray-400 mb-4">4 clips • 1.2 GB</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">Open</Button>
              <Button variant="ghost" size="sm"><Upload className="w-4 h-4" /></Button>
            </div>
          </DashboardCard>
        ))}
      </div>

      <DashboardCard title="Recent Files">
        <div className="text-center py-12 text-gray-400 border border-dashed border-dark-border rounded-lg bg-dark-bg/20">
          <Upload className="w-8 h-8 mx-auto mb-4 text-gray-500" />
          <p>Drag and drop your raw files here, or <span className="text-brand-purple cursor-pointer hover:underline">browse files</span></p>
          <p className="text-xs mt-2">MP4, MOV, WAV, MP3 up to 5GB</p>
        </div>
      </DashboardCard>
    </DashboardLayout>
  );
}
