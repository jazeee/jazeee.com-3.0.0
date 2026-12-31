import Stack from '@mui/material/Stack';

import { ExternalLink, InternalLink } from 'src/components/Links';
import { Spacer } from 'src/components/Spacers/Spacer';
import { PostLayout } from 'src/Posts/components/PostLayout';
import { Title } from 'src/components/Typography/Title';
import { Text } from 'src/components/Typography/Text';

import { FlakyTestDefinitions } from './Definitions';

export function FlakyTestsPost01() {
  return (
    <PostLayout
      layoutProps={{
        title: 'Flaky Tests and Engineering Impact',
        description:
          'Part one of a post discussing zero flaky tests in a software engineering team.',
      }}
      breadcrumbName="Flaky Tests - Part 1"
      headlineProps={{
        title: 'Flaky Tests and Engineering Impact',
        subtitle: 'Achieving the insurmountable.',
        date: '2023-03-17',
      }}
    >
      <Stack spacing={1}>
        <Text>
          As a software engineer, we all experience tests that sometimes fail. What do we do? Shrug
          and rerun. Engineers tend to consider test flake as an inevitable - a constant background
          problem that one simply endures.
        </Text>
        <Title variant="h2" component="h2">
          Summary
        </Title>
        <Text>
          As part of engineering software over the last few years, we identified flaky tests as a
          blocker to achieving a successful merge queue. Some of this can be addressed by analyzing
          the code tree and only running tests that are dependent on the merge&apos;s changes. This is
          fairly challenging, however, and the analyses don&apos;t identify a lot of dependencies.
          Full stack test systems, such as Cypress or Selenium, are particularly challenging.
        </Text>
        <Text>We identified a fundamental need to address flaky tests.</Text>
        <FlakyTestDefinitions />
        <Spacer height={1} />
        <Title variant="h2" component="h2">
          Why Test Flake Matters
        </Title>
        <Text>
          As software engineers make changes or add new code, they also execute tests to ensure that
          their contributions work as expected. Some changes are localized, but others can have a
          large breadth of impact.
        </Text>
        <Text>
          If there are existing or new flaky tests, engineers may encounter them as part of their
          work. This may be random and unpredictable, or it may be dependent on the time of day, or
          even dependent on external systems. These flaky tests are often quite frustrating,
          particularly if they are intermittent.
        </Text>
        <Title variant="h3" component="h3">
          Costs and Engineering Churn
        </Title>
        <Text>
          In addition, flaky tests are <em>expensive</em>, since engineers then spend valuable time to
          debug and resolve the issues. Often, engineers assume that they just broke something, and
          have to delve into their code in order to determine the root cause.
        </Text>
        <Text>
          In continuous integration processes, the tests are run on CI systems like{' '}
          <ExternalLink to="https://circleci.com/">CircleCI</ExternalLink> or as a{' '}
          <ExternalLink to="https://github.com/features/actions">Github Action</ExternalLink>. These
          processes take several minutes to execute, and engineers don&apos;t see the intermittent
          failure until they check their notifications. This delay means that engineers have to
          context switch back to their original work and then debug the issue. (Often, they simply
          rerun CI, in the hopes that the failed test is unrelated to their changes, which adds to CI
          execution costs.)
        </Text>
        <Title variant="h3" component="h3">
          Reliability
        </Title>
        <Text>
          In addition, even if they are <em>intermittent</em>, some flaky tests may be identifying
          real bugs in code. Since engineers tend to treat flaky tests as background noise, they
          become inured to these hidden bugs. Real bugs in code affect product quality, and therefore
          we should address them.
        </Text>
        <Title variant="h2" component="h2">
          Strategies for Achieving Reliable Tests
        </Title>
        <Text>
          In the <InternalLink to="../strategies">next post</InternalLink>, I will cover some
          strategies for achieving zero flake in continuous integration.
        </Text>
      </Stack>
    </PostLayout>
  );
}
