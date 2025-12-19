import React, { useState, useRef, useEffect } from "react";
import { Upload, X, FileText } from "lucide-react";
import { cn } from "../../utils/cn";
import Button from "./Button";
import OutlineInput, { OutlineInputProps } from "./OutlineInput";
import OutlineDropdown, { OutlineDropdownProps } from "./OutlineDropdown";

// Native HTML input attributes
type NativeInputAttributes = React.InputHTMLAttributes<HTMLInputElement>;

// Dropdown option type (matching OutlineDropdown)
export interface DropdownOption<T = string> {
  value?: T;
  label: string;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  isHeader?: boolean;
}

// Form field type - either 'input' or 'dropdown'
export type FormFieldType = 'input' | 'dropdown';

// Form field configuration - flexible to accept any OutlineInput or OutlineDropdown props
export interface FormFieldConfig {
  name: string; // Unique identifier for the field
  type: FormFieldType; // Field type: 'input' or 'dropdown'
  // Common props for both input and dropdown
  label?: string;
  required?: boolean;
  helperText?: string;
  error?: boolean;
  disabled?: boolean;
  className?: string;
  containerClassName?: string;
  defaultValue?: unknown; // Default value
  // Flex layout control - allows custom flex values for field width distribution
  flex?: number | string; // e.g., 1, 2, "1 1 200px" for flex-basis (default: 1 for equal width)
  minWidth?: string; // Minimum width for the field (e.g., "200px", "30%") - prevents fields from becoming too narrow
  // For input fields - can pass any OutlineInputProps and native HTML input attributes
  inputProps?: Omit<OutlineInputProps, 'dataTestId' | 'label' | 'value' | 'onChange' | 'error' | 'disabled' | 'helperText' | 'required' | 'className' | 'containerClassName'> & Partial<NativeInputAttributes>;
  // For dropdown fields - can pass any OutlineDropdownProps (except dataTestId, value, onChange which are handled)
  dropdownProps?: Omit<OutlineDropdownProps, 'dataTestId' | 'value' | 'onChange' | 'label' | 'error' | 'disabled' | 'required' | 'className' | 'containerClassName' | 'options'>;
  // Options for dropdown (required when type is 'dropdown')
  options?: DropdownOption[];
}

// FileUpload Component - Extracted from UploadCommissionStatement
interface FileUploadProps {
  dataTestId: string;
  label?: string;
  required?: boolean; // Show asterisk for required field
  accept?: string;
  multiple?: boolean;
  maxFileSize?: number; // Maximum file size (unit controlled by maxSizeUnit prop)
  onFileSelected?: (files: File | File[] | null) => void;
  className?: string;
  containerClassName?: string;
  disabled?: boolean;
  error?: boolean;
  success?: boolean;
  placeholder?: string;
  helperText?: string;
  showFileSize?: boolean; // Show file size in the preview
  showRemoveButton?: boolean; // Show remove button for individual files
  // New props
  clickToUpload?: boolean;
  showBrowseButton?: boolean; // Control browse button visibility when clickToUpload is true (default: true)
  uploadText?: string;
  maxSizeUnit?: 'KB' | 'MB'; // Unit for maxFileSize (default: 'MB')
  requiredWidth?: number;
  requiredHeight?: number;
  customSubtitle?: string;
  boxHeight?: number | string;
  boxWidth?: number | string;
  backgroundColor?: string;
  // Form variant props
  formFields?: FormFieldConfig[][]; // Array of rows, where each row is an array of form field configurations
  formPosition?: 'left' | 'right' | 'top' | 'bottom'; // Position of form relative to upload area
  formData?: Record<string, unknown>; // Controlled form data
  onFormChange?: (formData: Record<string, unknown>) => void; // Callback when form values change
  formClassName?: string; // Custom className for form container
  formGap?: number; // Gap between form fields (default: 25px) - used as fallback if formRowGap/formFieldGap not provided
  formRowGap?: number; // Gap between form rows (default: uses formGap)
  formFieldGap?: number; // Gap between fields within a row (default: uses formGap)
  // Action buttons props
  cancelButtonText?: string; // Text for cancel button (default: 'Cancel')
  uploadButtonText?: string; // Text for upload button (default: 'Upload & Process')
  cancelButtonLeftElement?: React.ReactNode; // Optional left element for cancel button (e.g., icon)
  cancelButtonRightElement?: React.ReactNode; // Optional right element for cancel button
  uploadButtonLeftElement?: React.ReactNode; // Optional left element for upload button (e.g., icon)
  uploadButtonRightElement?: React.ReactNode; // Optional right element for upload button
  onCancel?: () => void; // Callback when cancel button is clicked
  onUpload?: () => void; // Callback when upload button is clicked
  showActionButtons?: boolean; // Show cancel and upload buttons (default: false)
}

const FileUpload: React.FC<FileUploadProps> = ({
  dataTestId,
  label,
  required = false,
  accept = "*", // Allow any file type by default
  multiple = false,
  maxFileSize = 500, // 500MB default (deprecated)
  onFileSelected,
  className,
  containerClassName,
  disabled = false,
  error = false,
  success = false,
  placeholder = "Drag and drop your file here",
  helperText,
  showFileSize = true,
  showRemoveButton = true,
  // New props
  clickToUpload = false,
  showBrowseButton = true, // Default to true for backward compatibility and better UX
  uploadText = "Click to upload workspace logo",
  maxSizeUnit = 'MB',
  requiredWidth,
  requiredHeight,
  customSubtitle,
  boxHeight,
  boxWidth,
  backgroundColor,
  // Form variant props
  formFields = [],
  formPosition = 'right',
  formData: controlledFormData,
  onFormChange,
  formClassName,
  formGap = 25,
  formRowGap,
  formFieldGap,
  // Action buttons props
  cancelButtonText = 'Cancel',
  uploadButtonText = 'Upload & Process',
  cancelButtonLeftElement,
  cancelButtonRightElement,
  uploadButtonLeftElement,
  uploadButtonRightElement,
  onCancel,
  onUpload,
  showActionButtons = false,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [internalError, setInternalError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Clean label - remove any asterisks since we'll add it via required prop
  const cleanLabel = label?.replace(/\*/g, '').trim() || '';
  
  // Form data state (uncontrolled if formData prop is not provided)
  const [internalFormData, setInternalFormData] = useState<Record<string, unknown>>(() => {
    const initial: Record<string, unknown> = {};
    formFields.forEach(row => {
      row.forEach(field => {
        if (field.defaultValue !== undefined) {
          initial[field.name] = field.defaultValue;
        }
      });
    });
    return initial;
  });
  
  // Use controlled or uncontrolled form data
  const formData = controlledFormData !== undefined ? controlledFormData : internalFormData;
  const setFormData = (newData: Record<string, unknown>) => {
    if (controlledFormData === undefined) {
      setInternalFormData(newData);
    }
    onFormChange?.(newData);
  };

  // Check if form exists
  const hasForm = formFields && formFields.length > 0 && formFields.some(row => row.length > 0);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileValidation(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    
    if (e.target.files && e.target.files.length > 0) {
      handleFileValidation(Array.from(e.target.files));
    }
  };

  const validateImageDimensions = (file: File): Promise<{ valid: boolean; error?: string }> => {
    return new Promise((resolve) => {
      if (!file.type.startsWith('image/') || (!requiredWidth && !requiredHeight)) {
        resolve({ valid: true });
        return;
      }

      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      
      img.onload = () => {
        URL.revokeObjectURL(objectUrl);
        const errors: string[] = [];
        
        if (requiredWidth && img.width !== requiredWidth) {
          errors.push(`width must be ${requiredWidth}px`);
        }
        if (requiredHeight && img.height !== requiredHeight) {
          errors.push(`height must be ${requiredHeight}px`);
        }
        
        if (errors.length > 0) {
          resolve({
            valid: false,
            error: `Image must be ${requiredWidth || '?'}×${requiredHeight || '?'} px. Current: ${img.width}×${img.height} px`
          });
        } else {
          resolve({ valid: true });
        }
      };
      
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        resolve({ valid: true }); // If we can't load, skip dimension check
      };
      
      img.src = objectUrl;
    });
  };

  const handleFileValidation = async (files: File[]) => {
    const errors: string[] = [];
    const validFiles: File[] = [];
    
    for (const file of files) {
      let fileValid = true;
      let fileError = '';

      // Check file extension if accept is not "*"
      if (accept !== "*") {
        const allowedExtensions = accept.split(',').map(ext => ext.trim().replace('.', ''));
        const fileExtension = file.name.split(".").pop()?.toLowerCase();
        if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
          errors.push(`${file.name}: Invalid file type. Allowed: ${allowedExtensions.join(', ')}`);
          fileValid = false;
          continue;
        }
      }

      // Check file size
      if (fileValid && maxFileSize) {
        const fileSizeMB = file.size / (1024 * 1024);
        const fileSizeKB = file.size / 1024;
        
        if (maxSizeUnit === 'KB') {
          if (fileSizeKB > maxFileSize) {
            fileError = `File too large. Maximum size: ${maxFileSize}KB`;
            fileValid = false;
          }
        } else {
          // Default to MB
          if (fileSizeMB > maxFileSize) {
            fileError = `File too large. Maximum size: ${maxFileSize}MB`;
            fileValid = false;
          }
        }
      }

      // Check image dimensions if it's an image
      if (fileValid && file.type.startsWith('image/')) {
        const dimensionCheck = await validateImageDimensions(file);
        if (!dimensionCheck.valid) {
          fileError = dimensionCheck.error || 'Invalid image dimensions';
          fileValid = false;
        }
      }

      if (fileValid) {
        validFiles.push(file);
      } else if (fileError) {
        errors.push(`${file.name}: ${fileError}`);
      }
    }

    // Set validation errors for inline display
    setValidationErrors(errors);

    if (errors.length > 0) {
      setInternalError(true);
      if (validFiles.length === 0) {
        return;
      }
    }

    const finalFiles = multiple ? validFiles : validFiles.slice(0, 1);
    setSelectedFiles(finalFiles);
    setValidationErrors([]); // Clear errors on successful selection
    setInternalError(false); // Clear internal error state
    onFileSelected?.(multiple ? finalFiles : finalFiles[0] || null);
  };

  const handleBrowseClick = () => {
    if (disabled) return;
    fileInputRef.current?.click();
  };

  const handleClickToUpload = () => {
    if (disabled) return;
    fileInputRef.current?.click();
  };

  // Load image previews
  useEffect(() => {
    let isMounted = true;
    
    const loadImagePreviews = async () => {
      const previews: string[] = [];
      for (const file of selectedFiles) {
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          const promise = new Promise<string>((resolve) => {
            reader.onload = (e) => {
              resolve(e.target?.result as string);
            };
            reader.readAsDataURL(file);
          });
          previews.push(await promise);
        } else {
          previews.push('');
        }
      }
      
      // Only set state if component is still mounted
      if (isMounted) {
        setImagePreviews(previews);
      }
    };

    if (selectedFiles.length > 0) {
      loadImagePreviews();
    } else {
      if (isMounted) {
        setImagePreviews([]);
      }
    }
    
    // Cleanup function to prevent state updates after unmount
    return () => {
      isMounted = false;
    };
  }, [selectedFiles]);

  const handleRemoveFile = (index: number) => {
    if (disabled) return;
    
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
    setImagePreviews(newPreviews);
    setValidationErrors([]);
    setInternalError(false);
    onFileSelected?.(multiple ? newFiles : newFiles[0] || null);
  };

  const handleRemoveAllFiles = () => {
    if (disabled) return;
    
    setSelectedFiles([]);
    setImagePreviews([]);
    setValidationErrors([]);
    setInternalError(false);
    onFileSelected?.(null);
  };

  // Form field change handlers
  const handleFormFieldChange = (fieldName: string, value: unknown) => {
    const newFormData = { ...formData, [fieldName]: value };
    setFormData(newFormData);
  };

  // Render form fields
  const renderFormFields = () => {
    if (!formFields || formFields.length === 0) return null;

    // Use separate gap props if provided, otherwise fall back to formGap
    const rowGap = formRowGap !== undefined ? formRowGap : formGap;
    const fieldGap = formFieldGap !== undefined ? formFieldGap : formGap;

    return (
      <div 
        className={cn("flex flex-col", formClassName)}
        style={{ gap: `${rowGap}px` }}
      >
        {formFields.map((row, rowIndex) => {
          if (!row || row.length === 0) return null;

          return (
            <div 
              key={`row-${rowIndex}`}
              className="flex flex-wrap"
              style={{ gap: `${fieldGap}px` }}
            >
              {row.map((field) => {
                const fieldValue = formData[field.name] ?? field.defaultValue ?? '';
                
                // Clean label - remove any asterisks since the component will add its own when required
                const cleanFieldLabel = field.label?.replace(/\*/g, '').trim() || '';
                
                // Determine flex value - use field.flex if provided, otherwise default to 1
                const flexValue = field.flex !== undefined ? field.flex : '1 1 0%';
                
                // Build style object for field container
                const fieldStyle: React.CSSProperties = {
                  flex: flexValue,
                  minWidth: field.minWidth || '200px', // Default min-width to prevent too narrow on mobile
                };

                if (field.type === 'dropdown') {
                  if (!field.options || field.options.length === 0) {
                    return null;
                  }

                  return (
                    <div 
                      key={field.name} 
                      className={cn("min-w-0", field.containerClassName)}
                      style={fieldStyle}
                    >
                      <OutlineDropdown
                        dataTestId={`${dataTestId}-form-${field.name}`}
                        label={cleanFieldLabel}
                        options={field.options}
                        value={fieldValue}
                        onChange={(value) => handleFormFieldChange(field.name, value)}
                        disabled={disabled || field.disabled}
                        error={field.error}
                        required={field.required}
                        className={field.className}
                        containerClassName={field.containerClassName}
                        {...(field.dropdownProps || {})}
                      />
                      {field.helperText && (
                        <p className="text-sm mt-1" style={{ color: field.error ? 'var(--error, #ef4444)' : 'var(--text-secondary, #717182)' }}>
                          {field.helperText}
                        </p>
                      )}
                    </div>
                  );
                }

                // Input field - can be any type supported by OutlineInput
                return (
                  <div 
                    key={field.name} 
                    className={cn("min-w-0", field.containerClassName)}
                    style={fieldStyle}
                  >
                    <OutlineInput
                      dataTestId={`${dataTestId}-form-${field.name}`}
                      label={cleanFieldLabel}
                      value={String(fieldValue || '')}
                      onChange={(e) => handleFormFieldChange(field.name, e.target.value)}
                      disabled={disabled || field.disabled}
                      error={field.error}
                      required={field.required}
                      className={field.className}
                      containerClassName={field.containerClassName}
                      helperText={field.helperText}
                      helperTextSize="text-sm"
                      helperTextColor={field.error ? undefined : 'var(--text-secondary, #717182)'}
                      {...(field.inputProps || {})}
                    />
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  };

  // Get box dimensions
  const getBoxSize = (size: number | string | undefined, defaultSize: string): string => {
    if (!size) return defaultSize;
    if (typeof size === 'number') return `${size}px`;
    return size;
  };

  const containerWidth = getBoxSize(boxWidth, 'auto');
  const containerHeight = getBoxSize(boxHeight, 'auto');

  // Dynamic styling based on state
  const getBorderColor = () => {
    if (disabled) return 'var(--border-light, #d1d5db)';
    if (error || internalError) return 'var(--error, #ef4444)';
    if (success) return 'var(--success, #10b981)';
    if (dragActive) return 'var(--border-focus, #3b82f6)';
    return 'var(--border-light, #d1d5db)';
  };

  const getBackgroundColor = () => {
    if (backgroundColor) return backgroundColor;
    if (disabled) return 'var(--bg-hover, #f9fafb)';
    return 'var(--bg-primary, #ffffff)';
  };

  const inputId = `file-upload-${dataTestId}`;

  // Determine layout direction based on form position
  const getLayoutClasses = () => {
    if (!hasForm) return '';
    
    switch (formPosition) {
      case 'left':
        return 'flex-row-reverse';
      case 'right':
        return 'flex-row';
      case 'top':
        return 'flex-col-reverse';
      case 'bottom':
        return 'flex-col';
      default:
        return 'flex-row';
    }
  };

  // Get gap between form and upload area
  const getGapClass = () => {
    if (!hasForm) return '';
    return formPosition === 'left' || formPosition === 'right' ? 'gap-6' : 'gap-4';
  };

  // Get form container class
  const getFormContainerClass = () => {
    if (!hasForm) return 'mx-auto w-fit flex flex-col items-center';
    // Add pt-5 (20px) to match the upload label's vertical space (text-sm line-height ~20px + mb-2 ~8px = ~28px total)
    // Form fields have pt-2 (8px) built-in, so pt-5 gives us ~28px total to match the label
    const baseClasses = formPosition === 'left' || formPosition === 'right' ? 'flex-1 flex flex-col pt-5' : 'w-full pt-5';
    return baseClasses;
  };

  // Get upload container class
  const getUploadContainerClass = () => {
    if (!hasForm) return 'w-full';
    const baseClasses = formPosition === 'left' || formPosition === 'right' ? 'flex-1 flex flex-col' : 'w-full';
    return baseClasses;
  };

  const fileUploadContent = (
    <div className={cn(getUploadContainerClass())}>
      {/* Label - normal block label to match form fields */}
      {label && (
        <label
          htmlFor={inputId}
          className={cn(
            "block mb-2 text-sm font-medium",
            (error || internalError) ? "text-[var(--error)]" : success ? "text-[var(--success)]" : "text-[var(--text-primary)]"
          )}
        >
          {cleanLabel}
          {required && <span className="text-[var(--error)] ml-1">*</span>}
        </label>
      )}
      
      {/* File Upload Area */}
      <div
        className={cn(
          "relative border-2 border-dashed rounded-lg text-center transition-colors flex flex-col items-center justify-center flex-1",
          disabled ? "cursor-not-allowed opacity-50" : clickToUpload ? "cursor-pointer" : "",
          hasForm ? "w-full" : "mx-auto",
          className
        )}
        style={{
          borderColor: getBorderColor(),
          backgroundColor: getBackgroundColor(),
          width: hasForm ? '100%' : containerWidth,
          height: hasForm ? (containerHeight !== 'auto' ? containerHeight : undefined) : containerHeight,
          minHeight: hasForm 
            ? (containerHeight !== 'auto' ? containerHeight : 'var(--upload-min-height, 200px)')
            : (containerHeight === 'auto' && !hasForm ? 'var(--upload-min-height, 200px)' : undefined),
          minWidth: containerWidth === 'auto' && !hasForm ? 'var(--upload-min-width, 300px)' : undefined,
          padding: selectedFiles.length > 0 && imagePreviews[0] ? '0' : 'var(--upload-padding, 2rem)',
          overflow: 'hidden',
        }}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={clickToUpload ? handleClickToUpload : undefined}
        onMouseEnter={(e) => { 
          if (!dragActive && !disabled && !error && !internalError && !success) {
            e.currentTarget.style.borderColor = 'var(--border-focus, var(--primary, #3b82f6))';
          }
        }}
        onMouseLeave={(e) => { 
          if (!dragActive && !disabled) {
            e.currentTarget.style.borderColor = getBorderColor(); 
          }
        }}
      >
        <input
          ref={fileInputRef}
          id={inputId}
          type="file"
          className="hidden"
          accept={accept}
          multiple={multiple}
          onChange={handleFileSelect}
          disabled={disabled}
          data-testid={dataTestId}
        />

        {selectedFiles.length === 0 ? (
          <>
            <Upload 
              className="mx-auto mb-4" 
              style={{ 
                color: disabled ? 'var(--text-disabled, #9ca3af)' : 'var(--text-secondary, #6b7280)',
                width: 'var(--upload-icon-size, 36px)',
                height: 'var(--upload-icon-size, 36px)',
                strokeWidth: 1.5
              }} 
            />
            {clickToUpload ? (
              <>
                <p 
                  className="text-sm mb-1 cursor-pointer font-normal" 
                  style={{ color: disabled ? 'var(--text-disabled, #9ca3af)' : 'var(--text-primary, #0a0a0a)' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClickToUpload();
                  }}
                >
                  {uploadText}
                </p>
                {customSubtitle ? (
                  <p className="text-xs font-normal mb-1" style={{ color: disabled ? 'var(--text-disabled, #9ca3af)' : 'var(--text-secondary, #717182)' }}>
                    {customSubtitle}
                  </p>
                ) : (
                  <p className="text-sm font-normal mb-1" style={{ color: disabled ? 'var(--text-disabled, #9ca3af)' : 'var(--text-secondary, #717182)' }}>
                    {maxFileSize ? `Maximum size: ${maxFileSize}${maxSizeUnit}` : ''}
                    {multiple && " • Multiple files allowed"}
                  </p>
                )}
                {showBrowseButton && (
                  <p className="text-sm mb-1 font-normal" style={{ color: disabled ? 'var(--text-disabled, #9ca3af)' : 'var(--text-primary, #0a0a0a)' }}>
                    {placeholder}, or{" "}
                    <Button
                      dataTestId="browse-button"
                      variant="text"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBrowseClick();
                      }}
                      className="font-semibold hover:underline cursor-pointer focus:outline-none focus:ring-0 p-0"
                      disabled={disabled}
                    >
                      browse
                    </Button>
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="text-sm mb-1 font-normal" style={{ color: disabled ? 'var(--text-disabled, #9ca3af)' : 'var(--text-primary, #0a0a0a)' }}>
                  {placeholder || uploadText}, or{" "} 
                  <Button
                    dataTestId="browse-button"
                    variant="text"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBrowseClick();
                    }}
                    className="font-semibold hover:underline cursor-pointer focus:outline-none focus:ring-0 p-0"
                    disabled={disabled}
                  >
                    browse
                  </Button>
                </p>
                {customSubtitle ? (
                  <p className="text-xs font-normal mb-1" style={{ color: disabled ? 'var(--text-disabled, #9ca3af)' : 'var(--text-secondary, #717182)' }}>
                    {customSubtitle}
                  </p>
                ) : (
                  <p className="text-sm font-normal mb-1" style={{ color: disabled ? 'var(--text-disabled, #9ca3af)' : 'var(--text-secondary, #717182)' }}>
                    {maxFileSize ? `Maximum size: ${maxFileSize}${maxSizeUnit}` : ''}
                    {maxFileSize && multiple && " • "}
                    {multiple && "Multiple files allowed"}
                  </p>
              )}
            </>
            )}
          </>
        ) : (
          <div className="w-full h-full relative">
            {selectedFiles.map((file, index) => {
              const isImage = file.type.startsWith('image/');
              const preview = imagePreviews[index];
              
              return (
                <div key={`${file.name}-${index}`} className="w-full h-full relative">
                  {/* Image Preview */}
                  {isImage && preview ? (
                    <div className="w-full h-full flex items-center justify-center" style={{ overflow: 'hidden' }}>
                      <img
                        src={preview}
                        alt={file.name}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  ) : (
                    /* File Info for non-images */
                    <div className="flex flex-col items-center justify-center w-full h-full p-4">
                      {/* Icon and File Info Row */}
                      <div className="flex items-center gap-2 mb-3">
                        {/* File Icon */}
                        <FileText 
                          className="w-7 h-7 flex-shrink-0" 
                          style={{ color: 'var(--text-primary, #0a0a0a)' }}
                        />
                        {/* File Name and Size - stacked vertically */}
                        <div className="flex flex-col items-start">
                          <p className="text-sm font-semibold text-gray-900 truncate max-w-full" title={file.name}>{file.name}</p>
                          {showFileSize && (
                            <p className="text-xs text-gray-500 mt-0.5">
                              {maxSizeUnit === 'KB' ? `${(file.size / 1024).toFixed(2)} KB` : `${(file.size / 1024 / 1024).toFixed(2)} MB`}
                            </p>
                          )}
                        </div>
                      </div>
                      {/* Remove Button - centered below file info */}
                      {showRemoveButton && (
                        <button
                          data-testid={`${dataTestId}-remove-file-${index}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveFile(index);
                          }}
                          disabled={disabled}
                          className="flex items-center justify-center gap-1 text-sm transition-colors focus:outline-none cursor-pointer"
                          style={{
                            color: 'var(--text-secondary)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = 'var(--primary-hover, var(--primary))';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = 'var(--text-secondary)';
                          }}
                        >
                          <X className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                  )}

                  {/* Remove Button - positioned absolutely for images */}
                  {showRemoveButton && isImage && preview && (
                    <div className="absolute top-2 right-2">
                      <Button
                        dataTestId={`${dataTestId}-remove-file-${index}`}
                        variant="text"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveFile(index);
                        }}
                        className="text-black bg-white/80 hover:bg-gray-200 hover:text-black active:text-black focus:outline-none px-3 py-1 rounded shadow-sm"
                        disabled={disabled}
                      >
                        Remove
                      </Button>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Add More Files Button (only for multiple) */}
            {multiple && (
              <div className="mt-4 flex justify-center">
                <Button
                  dataTestId="add-more-files"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleBrowseClick();
                  }}
                  className="px-4 py-2"
                  disabled={disabled}
                >
                  Add More Files
                </Button>
              </div>
            )}

            {/* Remove All Button (only when multiple files) */}
            {multiple && selectedFiles.length > 1 && (
              <div className="mt-2 flex justify-center">
                <Button
                  dataTestId="remove-all-files"
                  variant="text"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveAllFiles();
                  }}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded"
                  disabled={disabled}
                >
                  Remove All
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Inline Validation Errors */}
      {validationErrors.length > 0 && (
        <div className="mt-2 space-y-1">
          {validationErrors.map((error, index) => (
            <p key={index} className="text-sm" style={{ color: 'var(--error, #ef4444)' }}>
              {error}
            </p>
          ))}
        </div>
      )}

      {/* Helper Text */}
      {helperText && (
        <p className="text-sm mt-2" style={{ color: (error || internalError) ? 'var(--error, #ef4444)' : 'var(--text-secondary, #717182)' }}>
          {helperText}
        </p>
      )}
    </div>
  );

  return (
    <div className={cn("w-full", containerClassName)}>
      {hasForm ? (
        <div className={cn("flex items-stretch", getLayoutClasses(), getGapClass())}>
          {/* Form Section */}
          <div className={getFormContainerClass()}>
            {renderFormFields()}
          </div>

          {/* File Upload Section */}
          {fileUploadContent}
        </div>
      ) : (
        fileUploadContent
      )}
      
      {/* Action Buttons - Bottom Right */}
      {showActionButtons && (
        <div className="flex justify-end gap-3 mt-6">
          <Button
            dataTestId={`${dataTestId}-cancel-button`}
            variant="outline"
            onClick={onCancel}
            disabled={disabled}
            leftElement={cancelButtonLeftElement}
            rightElement={cancelButtonRightElement}
          >
            {cancelButtonText}
          </Button>
          <Button
            dataTestId={`${dataTestId}-upload-button`}
            variant="contained"
            onClick={onUpload}
            disabled={disabled}
            leftElement={uploadButtonLeftElement}
            rightElement={uploadButtonRightElement}
          >
            {uploadButtonText}
          </Button>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
