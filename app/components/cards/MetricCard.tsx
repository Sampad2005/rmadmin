import { ReactNode } from "react";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  bgColor: string;
}

export default function MetricCard({
  title,
  value,
  icon,
  bgColor,
}: MetricCardProps) {
  return (
    <div className="bg-gradient-to-br from-blue-100/80 to-cyan-100/80 rounded-lg shadow-sm p-5 border border-blue-200/60">
      <p className="text-slate-600 text-sm font-medium">{title}</p>
      <div className="flex items-end justify-between mt-3">
        <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${bgColor} text-white`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
