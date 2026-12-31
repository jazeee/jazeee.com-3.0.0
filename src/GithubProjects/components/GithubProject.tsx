import Grid from '@mui/material/Grid';

import { GithubIcon } from '../../components/Icons/GithubIcon';
import { ExternalLink } from '../../components/Links';
import { ISoftwareProject } from '../types';
import { Text } from 'src/components/Typography/Text';

interface Props {
  project: ISoftwareProject;
}

export function GithubProject(props: Props) {
  const { project } = props;
  const { url, name, description, githubUrl } = project;
  return (
    <Grid
      container
      spacing={1}
      sx={{
        justifyContent: 'space-between',
        '& + &': {
          borderTop: `1px solid #e6e6e6`,
          marginTop: 1,
          paddingTop: 1,
        },
      }}
    >
      <Grid size={{ xs: 12, md: 'auto' }}>
        <Text sx={{ fontWeight: 'bold' }}>
          {url ? <ExternalLink to={url}>{name}</ExternalLink> : name}
          {description && ':'}
        </Text>
      </Grid>
      <Grid size={{ xs: 12, md: 'grow' }}>
        <Text>{description && `${description}`}</Text>
      </Grid>
      <Grid size={{ xs: 12, md: 'auto' }}>
        <Text
          sx={{
            textAlign: {
              xs: 'left',
              md: 'right',
            },
          }}
        >
          <ExternalLink to={githubUrl}>
            <GithubIcon
              sx={{
                fontSize: '1rem',
                color: 'grey',
                verticalAlign: 'middle',
                marginRight: 0.5,
              }}
            />
            Github
          </ExternalLink>
        </Text>
      </Grid>
    </Grid>
  );
}
