import { ErrorBoundary } from 'react-error-boundary';

import { SkillsPlots } from './SkillsPlots';
import { Layout } from '../Layouts/Layout';

export function SkillsPlotsPage() {
  return (
    <Layout title="Skills" description="Plots of engineering skills">
      <ErrorBoundary fallback={<div>Something went wrong rendering the skill plots.</div>}>
        <SkillsPlots />
      </ErrorBoundary>
    </Layout>
  );
}
