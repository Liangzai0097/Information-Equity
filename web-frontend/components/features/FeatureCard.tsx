import clsx from 'clsx';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href?: string;
  className?: string;
}

export default function FeatureCard({ 
  title, 
  description, 
  icon, 
  href,
  className 
}: FeatureCardProps) {
  const CardWrapper = ({ children }: { children: React.ReactNode }) => {
    if (href) {
      return (
        <Link href={href} className="block h-full group">
          {children}
        </Link>
      );
    }
    return <>{children}</>;
  };

  return (
    <CardWrapper>
      <div className={clsx(
        'relative h-full bg-white rounded-2xl p-6 md:p-8 border border-border-secondary shadow-sm',
        'hover:shadow-lg hover:border-primary-200 transition-all duration-300',
        'hover:-translate-y-1',
        href && 'cursor-pointer',
        className
      )}>
        <div className="flex flex-col h-full">
          <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-primary-500/25 group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>

          <h3 className="text-xl font-bold text-text-primary mb-3">
            {title}
          </h3>

          <p className="text-text-secondary leading-relaxed flex-1">
            {description}
          </p>

          {href && (
            <div className="mt-6 flex items-center gap-2 text-primary-600 font-medium group-hover:gap-3 transition-all duration-200">
              <span className="text-sm">了解更多</span>
              <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          )}
        </div>
      </div>
    </CardWrapper>
  );
}
