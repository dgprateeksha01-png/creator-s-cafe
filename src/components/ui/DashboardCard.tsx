import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DashboardCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export function DashboardCard({
  className,
  title,
  description,
  action,
  children,
  ...props
}: DashboardCardProps) {
  return (
    <div
      className={cn(
        "glass-panel rounded-xl overflow-hidden flex flex-col",
        className
      )}
      {...props}
    >
      {(title || description || action) && (
        <div className="flex items-center justify-between p-6 pb-4">
          <div className="space-y-1">
            {title && (
              <h3 className="font-heading font-semibold text-lg tracking-tight">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-sm text-gray-400">{description}</p>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-6 pt-0 flex-grow">{children}</div>
    </div>
  );
}
