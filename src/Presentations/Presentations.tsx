import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';

import { PRESENTATIONS } from './data';
import { PresentationDetails } from './Presentation';
import { Title } from 'src/components/Typography/Title';

export function Presentations() {
  return (
    <Container>
      <Title variant="h1" gutterBottom component="h1">
        Presentations
      </Title>
      <Grid container spacing={4}>
        {PRESENTATIONS.map((presentation) => {
          const { name, location } = presentation;
          return (
            <Grid size={{ xs: 12, lg: 6 }} key={`${name}-${location}`}>
              <PresentationDetails presentation={presentation} />
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
}
