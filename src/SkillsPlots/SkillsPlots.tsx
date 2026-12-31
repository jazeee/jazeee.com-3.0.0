import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import { LazyLoadedSkillsPlot } from './LoadablePlot';
import { skills } from '../SkillsData/utils';
import { Title } from 'src/components/Typography/Title';

export function SkillsPlots() {
  return (
    <Container maxWidth="lg">
      <Title variant="h1" gutterBottom component="h1">
        Skill Plots
      </Title>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: {
            xs: 2,
            md: 4,
          },
        }}
      >
        {skills.skillTypes.map((skillType) => (
          <Box key={skillType}>
            <LazyLoadedSkillsPlot skillType={skillType} />
          </Box>
        ))}
      </Box>
    </Container>
  );
}
