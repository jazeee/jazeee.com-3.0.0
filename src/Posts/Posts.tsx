import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { Title } from 'src/components/Typography/Title';
import { Text } from 'src/components/Typography/Text';

import { InternalLink } from 'src/components/Links';
import { Layout } from 'src/Layouts/Layout';

import { THIRD_PARTY_DEPENDENCIES_POST_TITLE } from './Engineering/ThirdPartyDependencies/Post';
import { BOUNDARY_SPACING_POST_TITLE } from './React/BoundaryMargins/Post';

export function PostsPage() {
  return (
    <Layout
      title="Flaky Tests and Engineering Impact"
      description="Part one of a post discussing zero flaky tests in a software engineering team."
    >
      <Container maxWidth="md">
        <Title variant="h1" component="h1">
          Articles
        </Title>
        <Box sx={{ display: 'grid', gap: 1 }}>
          <Text>
            Flaky Tests Series -{' '}
            <InternalLink to="./zero-flaky-tests/engineering-impact">
              Flaky Tests and Engineering Impact
            </InternalLink>
          </Text>
          <Text>
            Flaky Tests Series -{' '}
            <InternalLink to="./zero-flaky-tests/strategies">
              Reliable Testing Guidelines
            </InternalLink>
          </Text>
          <Text>
            React Series -{' '}
            <InternalLink to="./react/state-management">State Management</InternalLink>
          </Text>
          <Text>
            React Series -{' '}
            <InternalLink to="./react/boundary-spacing">{BOUNDARY_SPACING_POST_TITLE}</InternalLink>
          </Text>
          <Text>
            Engineering Series -{' '}
            <InternalLink to="./engineering/third-party-dependencies">
              {THIRD_PARTY_DEPENDENCIES_POST_TITLE}
            </InternalLink>
          </Text>
          <Text>
            Engineering Experiences -{' '}
            <InternalLink to="./engineering-2019-2023">
              My Engineering Contributions from 2019-2023
            </InternalLink>
          </Text>
          <Text>
            Notable Health Experiences -{' '}
            <InternalLink to="./notable-health-2024-2026">
              My Engineering Experience at Notable Health 2024-2026
            </InternalLink>
          </Text>
        </Box>
      </Container>
    </Layout>
  );
}
