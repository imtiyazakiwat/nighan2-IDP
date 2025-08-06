import React from 'react';
import { Button as MuiButton, ButtonProps } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
  root: {
    textTransform: 'none',
    borderRadius: 8,
    fontWeight: 500,
    padding: '8px 16px',
    fontSize: '0.875rem',
    minHeight: '40px',
    transition: 'all 300ms ease-out',
    '&:hover': {
      backgroundColor: 'rgba(37, 99, 235, 0.9)',
    },
  },
  contained: {
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    '&:hover': {
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    },
  },
  outlined: {
    border: `1px solid ${theme.palette.primary.main}`,
    '&:hover': {
      backgroundColor: 'rgba(37, 99, 235, 0.04)',
    },
  },
  text: {
    '&:hover': {
      backgroundColor: 'transparent',
    },
  },
  containedPrimary: {
    backgroundColor: theme.palette.primary.main,
    '&:hover': {
      backgroundColor: theme.palette.primary.dark,
    },
  },
  containedSecondary: {
    backgroundColor: theme.palette.secondary.main,
    '&:hover': {
      backgroundColor: theme.palette.secondary.dark,
    },
  },
  containedSuccess: {
    backgroundColor: theme.palette.success.main,
    '&:hover': {
      backgroundColor: theme.palette.success.dark,
    },
  },
  containedWarning: {
    backgroundColor: theme.palette.warning.main,
    '&:hover': {
      backgroundColor: theme.palette.warning.dark,
    },
  },
  containedError: {
    backgroundColor: theme.palette.error.main,
    '&:hover': {
      backgroundColor: theme.palette.error.dark,
    },
  },
  containedInfo: {
    backgroundColor: theme.palette.info.main,
    '&:hover': {
      backgroundColor: theme.palette.info.dark,
    },
  },
  small: {
    padding: '4px 12px',
    fontSize: '0.75rem',
    minHeight: '32px',
  },
  large: {
    padding: '12px 24px',
    fontSize: '1rem',
    minHeight: '48px',
  },
}));

export interface DevPortalButtonProps extends Omit<ButtonProps, 'color' | 'variant'> {
  variant?: 'contained' | 'outlined' | 'text';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button: React.FC<DevPortalButtonProps> = ({
  children,
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  loading = false,
  fullWidth = false,
  disabled,
  ...props
}) => {
  const classes = useStyles();

  const getVariantClass = () => {
    if (variant === 'contained') {
      switch (color) {
        case 'primary':
          return classes.containedPrimary;
        case 'secondary':
          return classes.containedSecondary;
        case 'success':
          return classes.containedSuccess;
        case 'warning':
          return classes.containedWarning;
        case 'error':
          return classes.containedError;
        case 'info':
          return classes.containedInfo;
        default:
          return classes.containedPrimary;
      }
    }
    return '';
  };

  const getSizeClass = () => {
    switch (size) {
      case 'small':
        return classes.small;
      case 'large':
        return classes.large;
      default:
        return '';
    }
  };

  const materialUiColor = color === 'primary' || color === 'secondary' ? color : 'primary';

  return (
    <MuiButton
      className={`${classes.root} ${classes[variant]} ${getVariantClass()} ${getSizeClass()}`}
      variant={variant}
      color={materialUiColor}
      size={size}
      disabled={disabled || loading}
      fullWidth={fullWidth}
      {...props}
    >
      {loading && (
        <span className="spinner" style={{ marginRight: '8px' }} />
      )}
      {children}
    </MuiButton>
  );
};

export default Button;