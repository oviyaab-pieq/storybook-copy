/**
 * Enhanced masking utilities with proper TypeScript typing and performance optimizations
 */

export type MaskType = 'none' | 'ssn' | 'us-phone' | 'date' | 'npn';

export interface MaskingResult {
  readonly formattedValue: string;
  readonly unmaskedValue: string;
  readonly isValid: boolean;
  readonly maxLength: number;
}

export interface MaskingConfig {
  readonly type: MaskType;
  readonly pattern: RegExp;
  readonly formatter: (value: string) => string;
  readonly validator: (value: string) => boolean;
  readonly maxLength: number;
}

// Mask configurations with proper validation
const MASK_CONFIGS: Record<MaskType, MaskingConfig> = {
  none: {
    type: 'none',
    pattern: /.*/,
    formatter: (value: string) => value,
    validator: () => true,
    maxLength: Infinity,
  },
  ssn: {
    type: 'ssn',
    pattern: /^\d{3}-?\d{2}-?\d{4}$/,
    formatter: (value: string) => {
      const numbers = value.replace(/\D/g, '');
      if (numbers.length <= 3) return numbers;
      if (numbers.length <= 5) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
      return `${numbers.slice(0, 3)}-${numbers.slice(3, 5)}-${numbers.slice(5, 9)}`;
    },
    validator: (value: string) => {
      const numbers = value.replace(/\D/g, '');
      return numbers.length === 9;
    },
    maxLength: 11, // ###-##-####
  },
  'us-phone': {
    type: 'us-phone',
    pattern: /^\(\d{3}\)\s\d{3}-\d{4}$/,
    formatter: (value: string) => {
      const numbers = value.replace(/\D/g, '');
      if (numbers.length === 0) return '';
      if (numbers.length <= 3) return numbers;
      if (numbers.length <= 6) return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
      return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
    },
    validator: (value: string) => {
      const numbers = value.replace(/\D/g, '');
      return numbers.length === 10;
    },
    maxLength: 14, // (###) ###-####
  },
  date: {
    type: 'date',
    pattern: /^\d{2}\/\d{2}\/\d{4}$/,
    formatter: (value: string) => {
      const numbers = value.replace(/\D/g, '');
      if (numbers.length <= 2) return numbers;
      if (numbers.length <= 4) return `${numbers.slice(0, 2)}/${numbers.slice(2)}`;
      return `${numbers.slice(0, 2)}/${numbers.slice(2, 4)}/${numbers.slice(4, 8)}`;
    },
    validator: (value: string) => {
      const numbers = value.replace(/\D/g, '');
      if (numbers.length !== 8) return false;
      
      const month = parseInt(numbers.slice(0, 2), 10);
      const day = parseInt(numbers.slice(2, 4), 10);
      const year = parseInt(numbers.slice(4, 8), 10);
      
      // Basic validation
      if (month < 1 || month > 12) return false;
      if (day < 1 || day > 31) return false;
      if (year < 1900 || year > 2100) return false;
      
      // More sophisticated date validation
      const date = new Date(year, month - 1, day);
      return date.getFullYear() === year && 
             date.getMonth() === month - 1 && 
             date.getDate() === day;
    },
    maxLength: 10, // mm/dd/yyyy
  },
  npn: {
    type: 'npn',
    pattern: /^\d{10}$/,
    formatter: (value: string) => {
      const numbers = value.replace(/\D/g, '');
      return numbers.slice(0, 10);
    },
    validator: (value: string) => {
      const numbers = value.replace(/\D/g, '');
      return numbers.length === 10;
    },
    maxLength: 10, // 10 digits only
  },
};

/**
 * Apply masking to a value with proper validation and formatting
 */
export const applyMasking = (value: string, maskType: MaskType): MaskingResult => {
  const config = MASK_CONFIGS[maskType];
  
  if (!config) {
    throw new Error(`Unknown mask type: ${maskType}`);
  }
  
  const formattedValue = config.formatter(value);
  const unmaskedValue = value.replace(/\D/g, '');
  const isValid = config.validator(formattedValue);
  
  return {
    formattedValue,
    unmaskedValue,
    isValid,
    maxLength: config.maxLength,
  };
};

/**
 * Get unmasked value (digits only)
 */
export const getUnmaskedValue = (value: string): string => {
  return value.replace(/\D/g, '');
};

/**
 * Validate if a value matches the expected mask format
 */
export const validateMaskedValue = (value: string, maskType: MaskType): boolean => {
  const config = MASK_CONFIGS[maskType];
  return config ? config.validator(value) : true;
};

/**
 * Get the maximum length for a mask type
 */
export const getMaskMaxLength = (maskType: MaskType): number => {
  const config = MASK_CONFIGS[maskType];
  return config ? config.maxLength : Infinity;
};

/**
 * Format date from Date object to string
 */
export const formatDateToString = (date: Date | null): string => {
  if (!date) return '';
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const yyyy = String(date.getFullYear());
  return `${mm}/${dd}/${yyyy}`;
};

/**
 * Parse date string to Date object
 */
export const parseDateFromString = (dateString: string): Date | null => {
  if (!dateString || dateString.length < 10) return null;
  
  const parts = dateString.split('/');
  if (parts.length !== 3) return null;
  
  const month = Number(parts[0]) - 1;
  const day = Number(parts[1]);
  const year = Number(parts[2]);
  
  const parsed = new Date(year, month, day);
  
  // Validate the parsed date
  if (isNaN(parsed.getTime())) return null;
  if (parsed.getFullYear() !== year || parsed.getMonth() !== month || parsed.getDate() !== day) {
    return null;
  }
  
  return parsed;
};
