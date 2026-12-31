import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import { PUBLICATIONS } from './data';
import { Publication } from './Publication';
import { Title } from 'src/components/Typography/Title';

export function Publications() {
  return (
    <Container>
      <Title variant="h1" gutterBottom component="h1">
        Publications
      </Title>
      <Box sx={{ display: 'grid', gap: 1 }}>
        {PUBLICATIONS.map((publication) => {
          return <Publication key={publication.name} publication={publication} />;
        })}
      </Box>
    </Container>
  );
}
