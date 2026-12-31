import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

import { Spacer } from 'src/components/Spacers/Spacer';
import { SIDE_BAR_URLS } from 'src/Navigation/siteBarItems';

import codeBackgroundImage from './images/codeBackground.png';
import { ExternalLink } from '../components/Links';
import { skills } from '../SkillsData/utils';
import { Title } from 'src/components/Typography/Title';
import { Text } from 'src/components/Typography/Text';

const webAppSkillNames = skills
  .getDomainSkills('Software Engineering')
  .filter((__skill, index) => index < 12)
  .map((skill) => skill.name);

export function Skills() {
  return (
    <Box
      sx={{
        backgroundImage: `url('${codeBackgroundImage}')`,
        backgroundColor: 'black',
        backgroundRepeat: 'repeat-y',
        position: 'relative',
      }}
    >
      <Box
        sx={{
          width: '100%',
          padding: 3,
        }}
      >
        <Box
          sx={{
            border: '2px solid #666',
            borderRadius: 4,
            backgroundColor: (theme) => theme.palette.background.default,
            marginLeft: 'auto',
            marginRight: 4,
            padding: 3,
            minWidth: '250px',
            width: '50%',
          }}
        >
          <Title variant="h2" component="h2">
            <b>React/Full Stack Software Engineer</b>
          </Title>
          <Text>Primary Developer Skills (Sorted by skill level):</Text>
          <Box sx={{ marginLeft: 2 }}>
            {webAppSkillNames.map((skillName) => (
              <Text key={skillName}>{skillName}</Text>
            ))}
          </Box>
          <Spacer height={1} />
          <Grid container spacing={1}>
            {SIDE_BAR_URLS.map((item) => {
              const { name, path } = item;
              return (
                <Grid key={path}>
                  <Text variant="body1">
                    <ExternalLink to={path}>{name}</ExternalLink>
                  </Text>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}
