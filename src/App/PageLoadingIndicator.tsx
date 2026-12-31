import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

import { Spacer } from 'src/components/Spacers/Spacer';
import { Title } from 'src/components/Typography/Title';

export function PageLoadingIndicator() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%', alignItems: 'center' }}>
      <Box sx={{ height: '35vh' }} />
      <CircularProgress color="secondary" size={64} />
      <Spacer height={2} />
      <Title variant="h2" component="h2">
        Loading...
      </Title>
    </Box>
  );
}
