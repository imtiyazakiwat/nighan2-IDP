import React from 'react';
import { Card as MuiCard, CardProps, CardContent, CardActions } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
  root: {
    borderRadius: 12,
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    transition: 'box-shadow 300ms ease-out',
    '&:hover': {
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    },
  },
  content: {
    padding: '24px', // spacing(6)
    '&:last-child': {
      paddingBottom: '24px', // spacing(6)
    },
  },
  actions: {
    padding: '16px 24px', // spacing(4) spacing(6)
    justifyContent: 'flex-end',
    '&:first-child': {
      paddingTop: '0',
    },
    '&:last-child': {
      paddingBottom: '0',
    },
  },
  outlined: {
    border: `1px solid ${theme.palette.divider}`,
    '&:hover': {
      borderColor: theme.palette.primary.main,
    },
  },
  elevated: {
    '&:hover': {
      boxShadow: '0 8px 16px -4px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },
  },
}));

export interface DevPortalCardProps extends Omit<CardProps, 'classes' | 'variant'> {
  variant?: 'elevated' | 'outlined';
  children?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export const Card: React.FC<DevPortalCardProps> = ({
  variant = 'elevated',
  children,
  actions,
  className,
  ...props
}) => {
  const classes = useStyles();

  const getVariantClass = () => {
    switch (variant) {
      case 'outlined':
        return classes.outlined;
      case 'elevated':
      default:
        return classes.elevated;
    }
  };

  const materialUiVariant = variant === 'outlined' ? 'outlined' : 'elevation';

  return (
    <MuiCard
      className={`${classes.root} ${getVariantClass()} ${className || ''}`}
      variant={materialUiVariant}
      {...props}
    >
      {children && (
        <CardContent className={classes.content}>
          {children}
        </CardContent>
      )}
      {actions && (
        <CardActions className={classes.actions}>
          {actions}
        </CardActions>
      )}
    </MuiCard>
  );
};

export default Card;