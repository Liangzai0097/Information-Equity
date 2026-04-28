import clsx from 'clsx';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company?: string;
  avatar?: string;
  className?: string;
}

export default function TestimonialCard({
  quote,
  author,
  role,
  company,
  avatar,
  className,
}: TestimonialCardProps) {
  return (
    <div className={clsx(
      'relative bg-white rounded-2xl p-6 md:p-8 border border-border-secondary shadow-sm',
      'hover:shadow-lg hover:border-primary-200 transition-all duration-300',
      className
    )}>
      <div className="flex flex-col h-full">
        <div className="mb-6">
          <svg className="w-10 h-10 text-primary-200" fill="currentColor" viewBox="0 0 32 32">
            <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
          </svg>
        </div>

        <blockquote className="text-text-primary leading-relaxed mb-6 flex-1">
          {quote}
        </blockquote>

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
            {avatar || author.charAt(0)}
          </div>
          <div>
            <div className="font-semibold text-text-primary">{author}</div>
            <div className="text-sm text-text-secondary">
              {role}
              {company && <span> · {company}</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
