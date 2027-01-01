import { Stack } from '@mui/material';

import { Image } from 'src/components/Image';
import { ExternalLink } from 'src/components/Links';
import { Title } from 'src/components/Typography/Title';
import { Text } from 'src/components/Typography/Text';

import gitContributions2024 from './assets/Git-contributions-2024.png';
import gitContributions2025 from './assets/Git-contributions-2025.png';
import gitContributions2026 from './assets/Git-contributions-2026.png';
import notableCommits2024 from './assets/Notable-commits-2024.png';
import notableCommits2025 from './assets/Notable-commits-2025.png';
import notableCommits2026 from './assets/Notable-commits-2026.png';

const NOTABLE_REPO_CONTRIBUTIONS = [
  {
    year: 2024,
    contributionsImage: gitContributions2024,
    commitsImage: notableCommits2024,
    url: 'https://github.com/jazeee?tab=overview&from=2024-01-01&to=2024-12-31',
  },
  {
    year: 2025,
    contributionsImage: gitContributions2025,
    commitsImage: notableCommits2025,
    url: 'https://github.com/jazeee?tab=overview&from=2025-01-01&to=2025-12-31',
  },
  {
    year: 2026,
    contributionsImage: gitContributions2026,
    commitsImage: notableCommits2026,
    url: 'https://github.com/jazeee?tab=overview&from=2026-01-01&to=2026-12-31',
    contributionIsHighlighted: true,
  },
];
interface Props {
  totalCommitsAreVisible: boolean;
}

export function ContributionMetrics2024To2026(props: Props) {
  const { totalCommitsAreVisible } = props;
  return (
    <Stack spacing={1}>
      <Text>
        Over the course of three years of software engineering at Notable Health, I made over{' '}
        <ExternalLink to="https://github.com/jazeee?tab=overview">
          2163 merged pull requests
        </ExternalLink>{' '}
        in my most recent year alone, on top of roughly 650-750 per year in a typical year.
      </Text>
      <Text>
        Notable squashes and merges, so each git commit on main reflects one pull request that was
        reviewed and approved by my peers. The git commits chart is therefore a faithful count of
        the pull requests merged into main.
      </Text>
      {!totalCommitsAreVisible && <Title variant="h2" component="h2">Sample Contributions</Title>}
      {NOTABLE_REPO_CONTRIBUTIONS.map((contribution) => {
        const { contributionsImage, commitsImage, url, year, contributionIsHighlighted = false } =
          contribution;
        if (totalCommitsAreVisible || contributionIsHighlighted) {
          return (
            <ExternalLink to={url} key={url} openInNewTabIsVisible={false}>
              <Stack spacing={1} sx={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                <Image src={contributionsImage} alt={`Notable contributions for ${year}`} width="100%" />
                <Image src={commitsImage} alt={`Notable commits for ${year}`} width="100%" />
              </Stack>
            </ExternalLink>
          );
        }
        return null;
      })}
    </Stack>
  );
}
