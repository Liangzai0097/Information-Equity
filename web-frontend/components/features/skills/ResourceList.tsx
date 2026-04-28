import clsx from 'clsx';
import { FiBook, FiVideo, FiFileText, FiFolder, FiExternalLink } from 'react-icons/fi';

import type { LearningResource } from '@shared/mocks/data/skills';

interface ResourceListProps {
  resources: LearningResource[];
}

const resourceTypeConfig = {
  '书籍': {
    icon: FiBook,
    color: 'text-primary-600',
    bgColor: 'bg-primary-50',
  },
  '课程': {
    icon: FiVideo,
    color: 'text-secondary-600',
    bgColor: 'bg-secondary-50',
  },
  '文档': {
    icon: FiFileText,
    color: 'text-success-600',
    bgColor: 'bg-success-50',
  },
  '项目': {
    icon: FiFolder,
    color: 'text-info-600',
    bgColor: 'bg-info-50',
  },
};

export default function ResourceList({ resources }: ResourceListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {resources.map((resource, index) => {
        const config = resourceTypeConfig[resource.type];
        const Icon = config.icon;
        const Wrapper = resource.url ? 'a' : 'div';
        
        return (
          <Wrapper
            key={index}
            href={resource.url}
            target={resource.url ? '_blank' : undefined}
            rel={resource.url ? 'noopener noreferrer' : undefined}
            className={clsx(
              'group flex items-start gap-4 p-4 bg-white border border-border-primary rounded-xl transition-all',
              resource.url && 'hover:border-primary-300 hover:shadow-md cursor-pointer'
            )}
          >
            <div className={clsx(
              'flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center',
              config.bgColor
            )}>
              <Icon className={clsx('w-6 h-6', config.color)} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-text-primary group-hover:text-primary-600 transition-colors">
                  {resource.title}
                </h3>
                {resource.url && (
                  <FiExternalLink className="w-4 h-4 text-text-tertiary flex-shrink-0 group-hover:text-primary-600" />
                )}
              </div>
              
              <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                {resource.description}
              </p>
              
              <span className={clsx(
                'inline-block mt-2 px-2 py-0.5 text-xs font-medium rounded',
                config.bgColor,
                config.color
              )}>
                {resource.type}
              </span>
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
}
