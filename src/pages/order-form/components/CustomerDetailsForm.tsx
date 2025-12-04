import { useState } from 'react';

import Icon from '../../../components/AppIcon';
import { OrderFormData, OrderFormErrors, FormField } from '../types';

interface CustomerDetailsFormProps {
  formData: OrderFormData;
  errors: OrderFormErrors;
  onChange: (field: keyof OrderFormData, value: string | number) => void;
  onValidate: (field: keyof OrderFormData) => void;
}

const CustomerDetailsForm = ({
  formData,
  errors,
  onChange,
  onValidate
}: CustomerDetailsFormProps) => {
  const [touchedFields, setTouchedFields] = useState<Set<keyof OrderFormData>>(new Set());

  const formFields: FormField[] = [
    {
      name: 'customerName',
      label: 'Full Name',
      type: 'text',
      placeholder: 'Enter your full name',
      description: 'As it appears on your ID',
      validation: [
        { required: true, message: 'Name is required' },
        { minLength: 2, message: 'Name must be at least 2 characters' },
        { maxLength: 100, message: 'Name must not exceed 100 characters' }
      ]
    },
    {
      name: 'phoneNumber',
      label: 'Phone Number',
      type: 'tel',
      placeholder: '+41 43 123 4567',
      description: 'For order updates and delivery coordination',
      validation: [
        { required: true, message: 'Phone number is required' },
        { pattern: /^(\+41|0)[1-9]\d{1,2}\s?\d{3}\s?\d{2}\s?\d{2}$/, message: 'Enter a valid Swiss phone number' }
      ]
    },
    {
      name: 'location',
      label: 'Location',
      type: 'text',
      placeholder: 'Enter your location in Zurich',
      description: 'Specific area or landmark for pickup/delivery',
      validation: [
        { required: true, message: 'Location is required' },
        { minLength: 5, message: 'Please provide more specific location details' },
        { maxLength: 200, message: 'Location must not exceed 200 characters' }
      ]
    },
    {
      name: 'notes',
      label: 'Additional Notes',
      type: 'textarea',
      placeholder: 'Any special instructions or preferences (optional)',
      description: 'Dietary restrictions, delivery instructions, etc.',
      validation: [
        { maxLength: 500, message: 'Notes must not exceed 500 characters' }
      ]
    }
  ];

  const handleBlur = (field: keyof OrderFormData) => {
    setTouchedFields(prev => new Set(prev).add(field));
    onValidate(field);
  };

  const handleChange = (field: keyof OrderFormData, value: string) => {
    onChange(field, value);
    if (touchedFields.has(field)) {
      onValidate(field);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="User" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Customer Details</h3>
          <p className="text-sm text-muted-foreground">
            Please provide your information for order processing
          </p>
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-5">
        {formFields.map((field) => (
          <div key={field.name}>
            {field.type === 'textarea' ? (
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  {field.label}
                  {field.validation?.some(v => v.required) && (
                    <span className="text-error ml-1">*</span>
                  )}
                </label>
                {field.description && (
                  <p className="text-xs text-muted-foreground">{field.description}</p>
                )}
                <textarea
                  name={field.name}
                  value={formData[field.name] as string || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  onBlur={() => handleBlur(field.name)}
                  placeholder={field.placeholder}
                  rows={4}
                  className={`
                    w-full px-4 py-3 rounded-lg
                    bg-card border-2 border-border
                    text-sm text-foreground
                    transition-all duration-base
                    focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
                    resize-none
                    ${errors[field.name] ? 'border-error' : ''}
                  `}
                />
                {errors[field.name] && (
                  <div className="flex items-center gap-2 text-sm text-error">
                    <Icon name="AlertCircle" size={16} />
                    <span>{errors[field.name]}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  {field.label}
                  {field.validation?.some(v => v.required) && (
                    <span className="text-error ml-1">*</span>
                  )}
                </label>
                {field.description && (
                  <p className="text-xs text-muted-foreground">{field.description}</p>
                )}
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name] as string || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  onBlur={() => handleBlur(field.name)}
                  placeholder={field.placeholder}
                  className={`
                    w-full px-4 py-3 rounded-lg
                    bg-card border-2 border-border
                    text-sm text-foreground
                    transition-all duration-base
                    focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
                    ${errors[field.name] ? 'border-error' : ''}
                  `}
                />
                {errors[field.name] && (
                  <div className="flex items-center gap-2 text-sm text-error">
                    <Icon name="AlertCircle" size={16} />
                    <span>{errors[field.name]}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Security Notice */}
      <div className="flex items-start gap-3 p-4 bg-success/10 rounded-lg border border-success/20">
        <Icon name="Shield" size={18} className="text-success mt-0.5" />
        <div className="flex-1">
          <p className="text-sm font-medium text-foreground mb-1">Secure Information</p>
          <p className="text-xs text-muted-foreground">
            Your personal information is encrypted and will only be used for order processing and delivery coordination.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetailsForm;