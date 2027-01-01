import { Stack } from '@mui/material';
import Container from '@mui/material/Container';

import { Image } from 'src/components/Image';
import { ExternalLink, InternalLink } from 'src/components/Links';

import { ContributionMetrics2024To2026 } from './ContributionMetrics2024-2026';
import gitContributions2026 from './assets/Git-contributions-2026.png';
import { Title } from 'src/components/Typography/Title';
import { Text } from 'src/components/Typography/Text';

export function ContributionMetrics2024AndOnContainer() {
  return (
    <Container>
      <Stack spacing={1}>
        <Title variant="h1" component="h1">
          Engineering Metrics 2024-2026
        </Title>
        <Text>
          From 2024 to 2026, I worked at Notable Health as a Principal Software Engineer. Over that
          time I made thousands of contributions across the Notable repositories, and merged 2163
          pull requests in my most recent year alone, on top of a typical 650-750 per year.
        </Text>
        <ExternalLink
          to="https://github.com/jazeee?tab=overview&from=2026-01-01&to=2026-12-31"
          openInNewTabIsVisible={false}
        >
          <Image
            src={gitContributions2026}
            alt="Notable Repo contribution screenshot for 2026"
            width="100%"
          />
        </ExternalLink>

        <ContributionMetrics2024To2026 totalCommitsAreVisible={false} />
        <InternalLink to="/posts/notable-health-2024-2026">Notable Engineering Blog Post</InternalLink>
      </Stack>
    </Container>
  );
}
