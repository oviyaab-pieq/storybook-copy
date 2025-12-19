import { useCallback, useMemo } from 'react';

export type MaskType = 'none' | 'ssn' | 'us-phone';

export interface MaskingResult {
  formattedValue: string;
  unmaskedValue: string;
  applyMask: (value: string) => string;
  getUnmaskedValue: (value: string) => string;
}

// Mask formatting functions - memoized for performance
const formatSSN = (value: string): string => {
  // Remove all non-numeric characters
  const numbers = value.replace(/\D/g, '');
  
  // Format as ###-##-####
  if (numbers.length <= 3) {
    return numbers;
  } else if (numbers.length <= 5) {
    return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
  } else {
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 5)}-${numbers.slice(5, 9)}`;
  }
};

const formatUSPhone = (value: string): string => {
  // Remove all non-numeric characters
  const numbers = value.replace(/\D/g, '');
  
  // Format as (###) ###-####
  if (numbers.length === 0) {
    return '';
  } else if (numbers.length <= 3) {
    return numbers;
  } else if (numbers.length <= 6) {
    return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
  } else {
    return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
  }
};

// Get unmasked value (digits only)
const getUnmaskedValue = (value: string): string => {
  return value.replace(/\D/g, '');
};

// Apply mask formatting based on mask type
const applyMask = (value: string, maskType: MaskType): string => {
  if (maskType === 'ssn') {
    return formatSSN(value);
  } else if (maskType === 'us-phone') {
    return formatUSPhone(value);
  }
  return value; // 'none' or other types
};

export const useMasking = (maskType: MaskType, value: string): MaskingResult => {
  // Memoize the formatted value to prevent unnecessary recalculations
  const formattedValue = useMemo(() => {
    return applyMask(value, maskType);
  }, [value, maskType]);

  // Memoize the unmasked value
  const unmaskedValue = useMemo(() => {
    return getUnmaskedValue(value);
  }, [value]);

  // Memoize the applyMask function
  const applyMaskCallback = useCallback((inputValue: string) => {
    return applyMask(inputValue, maskType);
  }, [maskType]);

  // Memoize the getUnmaskedValue function
  const getUnmaskedValueCallback = useCallback((inputValue: string) => {
    return getUnmaskedValue(inputValue);
  }, []);

  return {
    formattedValue,
    unmaskedValue,
    applyMask: applyMaskCallback,
    getUnmaskedValue: getUnmaskedValueCallback,
  };
};
