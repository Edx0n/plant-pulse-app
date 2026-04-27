import React from 'react';
import { format, subDays, isSameDay, parseISO } from 'date-fns';
import { usePlantStore } from '../store/usePlantStore';
import { cn } from '../lib/utils';

export const CareHeatmap: React.FC = () => {
  const logs = usePlantStore((state) => state.logs);
  
  const last30Days = Array.from({ length: 30 }, (_, i) => subDays(new Date(), 29 - i));

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">Care Activity (Last 30 Days)</h3>
      <div className="flex flex-wrap gap-2">
        {last30Days.map((day) => {
          const dayLogs = logs.filter(l => isSameDay(parseISO(l.date), day));
          const intensity = dayLogs.length;
          
          return (
            <div
              key={day.toISOString()}
              title={`${format(day, 'MMM d')}: ${intensity} actions`}
              className={cn(
                "w-4 h-4 rounded-sm transition-colors cursor-help",
                intensity === 0 && "bg-slate-100",
                intensity === 1 && "bg-forest-200",
                intensity === 2 && "bg-forest-400",
                intensity >= 3 && "bg-forest-600"
              )}
            />
          );
        })}
      </div>
      <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-sm bg-slate-100" />
          <span>None</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-sm bg-forest-600" />
          <span>High activity</span>
        </div>
      </div>
    </div>
  );
};