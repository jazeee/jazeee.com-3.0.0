import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { Header } from 'src/Navigation';

import { AppRoutes } from './Routes';

export function AppContent() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header siteTitle="Jaz Singh" />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <AppRoutes />
      </Box>
      <Box component="footer" sx={{ paddingTop: 2, paddingBottom: 1 }}>
        <Typography sx={{ textAlign: 'center' }}>© {new Date().getFullYear()} Jaz Singh</Typography>
      </Box>
    </Box>
  );
}

export default AppContent;
