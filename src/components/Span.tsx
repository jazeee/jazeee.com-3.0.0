import Box, { BoxProps } from '@mui/material/Box';
import { forwardRef } from 'react';

export const Span = forwardRef((props: Omit<BoxProps, 'component'>, ref) => {
  return <Box component="span" {...props} ref={ref} />;
});
