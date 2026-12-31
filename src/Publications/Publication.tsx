import Box from '@mui/material/Box';

import { IPublication } from './data';
import { ExternalLink } from '../components/Links';
import { Title } from 'src/components/Typography/Title';
import { Text } from 'src/components/Typography/Text';

interface Props {
  publication: IPublication;
}

export function Publication(props: Props) {
  const { publication } = props;
  return (
    <Box
      sx={{
        '& + &': {
          borderTop: '1px solid #e6e6e6',
        },
      }}
    >
      <Title variant="h6" component="h6">
        <ExternalLink to={publication.url}>{publication.name}</ExternalLink>
      </Title>
      <Text variant="subtitle1">
        {publication.authors}
      </Text>
      <Text variant="caption">
        {publication.media} - ({publication.date})
      </Text>
    </Box>
  );
}
