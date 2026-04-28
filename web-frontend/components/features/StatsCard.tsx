import clsx from 'clsx';

interface StatsCardProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
  className?: string;
}

export default function StatsCard({ value, label, icon, className }: StatsCardProps) {
  return (
    <div className={clsx(
      'relative bg-white rounded-2xl p-6 md:p-8 border border-border-secondary shadow-sm hover:shadow-md transition-shadow duration-200',
      className
    )}>
      <div className="flex flex-col items-center text-center">
        {icon && (
          <div className="mb-4 w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-500">
            {icon}
          </div>
        )}
        <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
          {value}
        </div>
        <div className="text-sm md:text-base text-text-secondary">
          {label}
        </div>
      </div>
    </div>
  );
}
