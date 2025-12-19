 import React from 'react';
import OutlineInput from './OutlineInput';
import OutlineDropdown from './OutlineDropdown';
import { cn } from '../../utils/cn';

// Dynamic field configuration interfaces
export interface FieldConfig {
  key: string;
  variant: string;
  placeholder: string;
  label?: string;
  mask?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
}

export interface SectionConfig {
  section: string;
  title: string;
  icon?: React.ReactNode;
  fields: FieldConfig[];
  gridClass: string;
}

interface ContactInformationCardProps {
  readonly dataTestId?: string;
  readonly className?: string;
  readonly fieldConfigs: SectionConfig[];
  readonly formData: Record<string, string>;
  readonly errors?: Record<string, boolean>;
  readonly success?: Record<string, boolean>;
  readonly required?: Record<string, boolean>;
  readonly onInputChange: (field: string, value: string) => void;
  readonly onDropdownChange: (field: string, value: string) => void;
  readonly dropdownOptions?: Array<{ value: string; label: string }>;
  readonly title?: string;
  readonly icon?: React.ReactNode;
  readonly size?: 'sm' | 'md' | 'lg';
  readonly showSectionHeaders?: boolean;
  readonly customStyling?: {
    backgroundColor?: string;
    borderWidth?: number;
    borderColor?: string;
  };
}

const ContactInformationCard: React.FC<ContactInformationCardProps> = ({
  dataTestId,
  className,
  fieldConfigs,
  formData,
  errors = {},
  required = {},
  onInputChange,
  onDropdownChange,
  dropdownOptions = [],
  title = "Contact Information",
  // icon prop is accepted for backward compatibility but no longer used
  size = "md",
  showSectionHeaders = false,
  customStyling = {}
}) => {
  // Helper function to render individual fields
  const renderField = (field: FieldConfig) => {
    const fieldValue = formData[field.key] || '';
    const fieldError = errors[field.key];
    const fieldRequired = required[field.key];
    const fieldLabel = field.label || field.key.charAt(0).toUpperCase() + field.key.slice(1).replace(/([A-Z])/g, ' $1');

    if (field.variant === 'dropdown') {
      return (
        <OutlineDropdown
          key={field.key}
          dataTestId={`${dataTestId}-${field.key}`}
          label={fieldLabel}
          options={dropdownOptions}
          value={fieldValue}
          onChange={(value) => onDropdownChange(field.key, Array.isArray(value) ? value[0] : value as string)}
          placeholder={field.placeholder}
          searchable={field.searchable}
          searchPlaceholder={field.searchPlaceholder}
          size={size}
          error={fieldError}
          className="[&_span]:text-[var(--text-primary, #0a0a0a)] [&_div]:text-[var(--text-primary, #0a0a0a)] [&_button]:text-[var(--text-primary, #0a0a0a)] [&_input]:text-[var(--text-primary, #0a0a0a)] [&_li]:text-[var(--text-primary, #0a0a0a)] [&_li:hover]:bg-[var(--bg-hover, var(--hover-color, #FAF0E6))] [&_li[data-selected]]:bg-[var(--bg-hover, var(--hover-color, #FAF0E6))] [&_li[data-selected]]:text-[var(--text-primary, #0a0a0a)]"
        />
      );
    }

    // Map variant to input type for OutlineInput
    const getInputType = (variant: string): string => {
      switch (variant) {
        case 'email':
          return 'email';
        case 'calendar':
          return 'date';
        case 'phone':
          return 'tel';
        default:
          return 'text';
      }
    };

    return (
      <OutlineInput
        key={field.key}
        dataTestId={`${dataTestId}-${field.key}`}
        label={fieldLabel}
        type={getInputType(field.variant)}
        size={size}
        value={fieldValue}
        onChange={(e) => onInputChange(field.key, e.target.value)}
        placeholder={field.placeholder}
        mask={field.mask as 'none' | 'ssn' | 'us-phone' | undefined}
        error={fieldError}
        required={fieldRequired}
        backgroundColor={customStyling.backgroundColor}
        borderColor={customStyling.borderColor}
      />
    );
  };

  return (
    <div 
      data-testid={dataTestId} 
      className={cn(
        "bg-white p-6 border border-gray-200 rounded-lg",
        className
      )}
    >
      <div className="mb-6">
        <h2 className="font-bold text-[var(--text-base, 1rem)] text-[var(--text-primary, #0a0a0a)]">
          {title}
        </h2>
      </div>

      {fieldConfigs.map((section, index) => (
        <div key={section.section || `section-${index}`}>
          {/* Add horizontal line only before sections that have titles */}
          {showSectionHeaders && section.title && index > 0 && (
            <hr className="border-gray-200 my-6" />
          )}
          
          {/* Section header with title and icon */}
          {showSectionHeaders && section.title && (
            <div className="flex items-center gap-2 mb-4">
              {section.icon && (
                <div className="flex items-center justify-center">
                  {section.icon}
                </div>
              )}
              <h3 className="font-semibold text-gray-900 text-base">
                {section.title}
              </h3>
            </div>
          )}
          
          {/* Section fields */}
          <div className={section.gridClass}>
            {section.fields.map((field) => (
              <div key={`${section.section}-${field.key}`}>
                {renderField(field)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// Generic helper function to create a section configuration
// eslint-disable-next-line react-refresh/only-export-components
export const createSectionConfig = (
  sectionId: string,
  title: string,
  fields: FieldConfig[],
  icon?: React.ReactNode,
  gridClass: string = 'grid grid-cols-1 md:grid-cols-2 gap-4'
): SectionConfig => {
  return {
    section: sectionId,
    title,
    icon,
    fields,
    gridClass
  };
};

// Generic helper function to create a field configuration
// eslint-disable-next-line react-refresh/only-export-components
export const createFieldConfig = (
  key: string,
  variant: string,
  placeholder: string,
  options?: {
    label?: string;
    mask?: string;
    searchable?: boolean;
    searchPlaceholder?: string;
  }
): FieldConfig => {
  return {
    key,
    variant,
    placeholder,
    label: options?.label,
    mask: options?.mask,
    searchable: options?.searchable,
    searchPlaceholder: options?.searchPlaceholder
  };
};

export default ContactInformationCard;
