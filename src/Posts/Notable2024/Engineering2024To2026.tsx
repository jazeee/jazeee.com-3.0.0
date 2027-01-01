import { Stack } from '@mui/material';

import { Image } from 'src/components/Image';
import { ExternalLink } from 'src/components/Links';
import { Spacer } from 'src/components/Spacers/Spacer';
import { Text } from 'src/components/Typography/Text';
import { Title } from 'src/components/Typography/Title';
import { PostLayout } from 'src/Posts/components/PostLayout';

import gitContributions2024 from './assets/Git-contributions-2024.png';
import gitContributions2025 from './assets/Git-contributions-2025.png';
import gitContributions2026 from './assets/Git-contributions-2026.png';
import notableCommits2024 from './assets/Notable-commits-2024.png';
import notableCommits2025 from './assets/Notable-commits-2025.png';
import notableCommits2026 from './assets/Notable-commits-2026.png';
import { ContributionMetrics2024To2026 } from './ContributionMetrics2024-2026';

export function Engineering2024To2026Post() {
  return (
    <PostLayout
      layoutProps={{
        title: 'My Engineering Experience at Notable Health 2024-Present',
        description: 'My engineering work at Notable Health, 2024-',
        seoProps: {
          image: gitContributions2026,
        },
      }}
      breadcrumbName="Engineering 2024-Present"
      headlineProps={{
        title: 'My Engineering Experience at Notable Health',
        date: '2024-Present',
      }}
    >
      <Text>
        I have been working at <ExternalLink to="https://notablehealth.com">Notable Health</ExternalLink> since mid
        2024 as a Front end technical lead.
      </Text>
      <Title variant="h2" component="h2">
        Background
      </Title>
      <Text>
        I joined as a Front end technical lead, and am working as a Principal Software Engineer. With the explosion
        of AI in the industry, my role has evolved significantly, and these days, I am working across multiple AI-driven initiatives. This is a three-year snapshot of my contribution to Notable from 2024 to 2026.
      </Text>
      <Title variant="h2" component="h2">
        2026 - The AI Ramp Up
      </Title>
      <Text>
        The main change in 2026 was an AI ramp up around mid-2026, which effectively doubled my
        contributions. Before that, my contributions had been around 4000, which is pretty solid pre-AI.
        AI changed all that, allowing me to more than double my contributions to over 8700.
      </Text>
      <Text>
        My merged pull requests ramped up from 20-30 per week to 80-120 per week, with a peak of
        169 pull requests merged in a single week. That peak is one pull request reviewed and
        approved in 14.2 minutes, continuously, across the 40 hour work week.
      </Text>
      <Text>
        A typical year I would be merging 650-750 pull requests, but in this last year I ramped up
        to 2163. AI assistance played a significant role in this increase, enabling me to continue my core contributions
        while scaling background tasks efficiently. Often, codebases end up with lingering technical debt, and onerous
        maintenance tasks. AI assistance allowed me to handle these efficiently, keeping the codebase healthy while continuing to deliver new features.
      </Text>
      <Text>
        For me, the key was to create tools to manage my background agents and workflows, allowing me to manage 16 agents simultaneously and keep track of their progress. For example, I have a <ExternalLink to="https://github.com/jazeee/worktree-dashboard" openInNewTabIsVisible={true}>git-worktree dashboard</ExternalLink> that helps me monitor the status of each agent and their respective tasks, and a <ExternalLink to="https://github.com/jazeee/review-queue" openInNewTabIsVisible={true}>review queue dashboard</ExternalLink> that helps me keep track of pending reviews and their progress.
      </Text>
      <Title variant="h2" component="h2">
        Contribution Metrics
      </Title>
      <ContributionMetrics2024To2026 totalCommitsAreVisible />
      <Spacer height={1} />
      <Title variant="h2" component="h2">
        What the Charts Show
      </Title>
      <Stack spacing={1}>
        <Text>
          The contributions chart shows my overall activity per year, and the commits chart shows
          the squash-merged pull requests that landed on main. Because Notable squashes and merges,
          each commit is one reviewed and approved pull request.
        </Text>
        <ExternalLink
          to="https://github.com/jazeee?tab=overview&from=2024-01-01&to=2024-12-31"
          openInNewTabIsVisible={false}
        >
          <Image src={gitContributions2024} alt="Notable contributions 2024" width="100%" />
        </ExternalLink>
        <ExternalLink
          to="https://github.com/jazeee?tab=overview&from=2025-01-01&to=2025-12-31"
          openInNewTabIsVisible={false}
        >
          <Image src={gitContributions2025} alt="Notable contributions 2025" width="100%" />
        </ExternalLink>
        <Text>In 2026, the following plot appears to be less active in the first half of the year, however, this is a color scale anomaly. The total contributions are more than double, so a bright green in 2026 represents a significantly higher number of contributions compared to previous years.</Text>
        <ExternalLink
          to="https://github.com/jazeee?tab=overview&from=2026-01-01&to=2026-12-31"
          openInNewTabIsVisible={false}
        >
          <Image src={gitContributions2026} alt="Notable contributions 2026" width="100%" />
        </ExternalLink>
        <ExternalLink
          to="https://github.com/jazeee?tab=overview&from=2024-01-01&to=2024-12-31"
          openInNewTabIsVisible={false}
        >
          <Image src={notableCommits2024} alt="Notable commits 2024" width="100%" />
        </ExternalLink>
        <ExternalLink
          to="https://github.com/jazeee?tab=overview&from=2025-01-01&to=2025-12-31"
          openInNewTabIsVisible={false}
        >
          <Image src={notableCommits2025} alt="Notable commits 2025" width="100%" />
        </ExternalLink>
        <ExternalLink
          to="https://github.com/jazeee?tab=overview&from=2026-01-01&to=2026-12-31"
          openInNewTabIsVisible={false}
        >
          <Image src={notableCommits2026} alt="Notable commits 2026" width="100%" />
        </ExternalLink>
      </Stack>
      <Title variant="h2" component="h2">
        Continuing
      </Title>
      <Text>
        I look forward to the coming years at Notable Health and how AI will evolve our work. We will certainly face new challenges from security risks and the ever-present risks that AI is exposing.
      </Text>
      <Text>
        Our jobs, as engineers, will be to navigate these challenges while continuing to tackle those ongoing engineering challenges. Fun times.
      </Text>
    </PostLayout>
  );
}
