import React, { useState } from 'react';
import { 
  Input as MuiInput, 
  InputLabel, 
  InputProps as MuiInputProps,
  FormHelperText,
  FormControl,
  FormControlProps,
} from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
  root: {
    marginBottom: '16px', // spacing(4)
  },
  input: {
    fontSize: '0.875rem',
    padding: '8px 12px',
    '& fieldset': {
      borderRadius: 8,
    },
  },
  outlined: {
    '& fieldset': {
      borderColor: '#D1D5DB', // Grey 300
    },
    '&:hover fieldset': {
      borderColor: '#9CA3AF', // Grey 400
    },
    '&.Mui-focused fieldset': {
      borderColor: '#2563EB', // Primary blue
    },
  },
  error: {
    '& fieldset': {
      borderColor: '#DC2626', // Error red
    },
  },
  success: {
    '& fieldset': {
      borderColor: '#059669', // Success green
    },
  },
  disabled: {
    '& fieldset': {
      borderColor: '#E5E7EB', // Grey 200
      backgroundColor: '#F3F4F6', // Grey 100
    },
  },
  label: {
    fontSize: '0.875rem',
    fontWeight: 500,
    marginBottom: '4px',
    color: '#374151', // Grey 600
  },
  helperText: {
    fontSize: '0.75rem',
    lineHeight: 1.5,
    marginTop: '4px',
  },
  errorText: {
    color: '#DC2626', // Error red
  },
  successText: {
    color: '#059669', // Success green
  },
}));

export interface DevPortalInputProps extends Omit<MuiInputProps, 'error'> {
  label?: string;
  helperText?: string;
  error?: boolean;
  success?: boolean;
  required?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
}

export const Input: React.FC<DevPortalInputProps> = ({
  label,
  helperText,
  error = false,
  success = false,
  required = false,
  fullWidth = true,
  disabled = false,
  id,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const classes = useStyles();

  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const inputClasses = `${classes.input} ${classes.outlined} ${error ? classes.error : ''} ${success ? classes.success : ''} ${disabled ? classes.disabled : ''}`;

  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    if (props.onFocus) {
      props.onFocus(event);
    }
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    if (props.onBlur) {
      props.onBlur(event);
    }
  };

  const getHelperTextClass = () => {
    if (error) return classes.errorText;
    if (success) return classes.successText;
    return '';
  };

  return (
    <FormControl 
      className={classes.root} 
      fullWidth={fullWidth}
      error={error}
      disabled={disabled}
    >
      {label && (
        <InputLabel 
          className={classes.label} 
          htmlFor={inputId}
          required={required}
        >
          {label}
          {required && <span style={{ color: '#DC2626', marginLeft: '4px' }}>*</span>}
        </InputLabel>
      )}
      <MuiInput
        id={inputId}
        className={inputClasses}
        fullWidth={fullWidth}
        disabled={disabled}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...props}
      />
      {helperText && (
        <FormHelperText className={`${classes.helperText} ${getHelperTextClass()}`}>
          {helperText}
        </FormHelperText>
      )}
    </FormControl>
  );
};

export default Input;