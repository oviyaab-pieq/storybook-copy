import React from 'react';
import { cn } from '../../utils/cn';

export interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

type Alignment = 'Default' | 'Right' | 'Center';

interface TabNavigationProps {
  dataTestId?: string;
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
  containerClassName?: string;
  alignment?: Alignment;
}

const TabNavigation: React.FC<TabNavigationProps> = ({
  dataTestId = 'tab-navigation',
  tabs,
  activeTab,
  onTabChange,
  className,
  containerClassName,
  alignment = 'Default'
}) => {
  const getAlignmentClasses = () => {
    switch (alignment) {
      case 'Right':
        return 'flex justify-end';
      case 'Center':
        return 'flex justify-center';
      case 'Default':
      default:
        return '';
    }
  };

  return (
    <div className={cn(getAlignmentClasses())}>
      <div 
        data-testid={dataTestId}
        className={cn(
          'bg-gray-200 px-0.5 sm:px-1 py-1 mx-1 sm:mx-2 mt-2 rounded-full overflow-x-auto w-fit',
          containerClassName
        )}
      >
        <div className={cn('flex gap-1 min-w-max', className)}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                'h-8 px-3 sm:px-4 font-medium text-xs sm:text-sm transition-all duration-200 rounded-full flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer min-w-[5ch]',
                activeTab === tab.id
                  ? 'bg-white text-gray-900 shadow-sm' // white pill only when active
                  : 'text-gray-600' // inactive tabs have no hover effect
              )}
              data-testid={`${dataTestId}-tab-${tab.id}`}
            >
              <span className="hidden sm:inline">{tab.icon && tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TabNavigation;