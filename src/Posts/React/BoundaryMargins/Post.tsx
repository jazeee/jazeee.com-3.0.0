import { Stack } from '@mui/material';

import { Code } from 'src/Posts/components/Code';
import { PostLayout } from 'src/Posts/components/PostLayout';

import { BOUNDARY_MARGINS_CODE_SAMPLES } from './codeSamples';
import { StackOfResponsiveCards } from './ExampleComponents/NoMargin/StackOfResponsiveCards';
import { StackOfSimpleCards } from './ExampleComponents/NoMargin/StackOfSimpleCards';
import { StackOfColumnFixedMarginedCards } from './ExampleComponents/WithMargins/StackOfColumnFixedMarginedCards';
import { StackOfMarginedCards } from './ExampleComponents/WithMargins/StackOfMarginedCards';
import { StackOfResponsiveMarginedCards } from './ExampleComponents/WithMargins/StackOfResponsiveCards';
import { UnfixableResponsiveRowCards } from './ExampleComponents/WithMargins/UnfixableResponsiveRowCards';
import { ExampleComponentWrapper } from './ExampleComponentWrapper';
import { CodeBlock } from '../../components/CodeBlock';
import { WarningLine } from '../../components/WarningLine';
import { Title } from 'src/components/Typography/Title';
import { Text } from 'src/components/Typography/Text';

export const BOUNDARY_SPACING_POST_TITLE = 'Boundary Spacing and Composable Components';

export function BoundarySpacingAndComposableComponents() {
  return (
    <PostLayout
      layoutProps={{
        title: BOUNDARY_SPACING_POST_TITLE,
        description: 'Boundary Spacing and Composable Component Guidelines.',
      }}
      breadcrumbName={BOUNDARY_SPACING_POST_TITLE}
      headlineProps={{
        title: BOUNDARY_SPACING_POST_TITLE,
        date: '2023-08-11',
      }}
    >
      <Stack spacing={2}>
        <Title variant="h2" component="h2">Summary</Title>
        <Text>
          Boundary margins around components make components less composable. Other than page layout
          components, do not add boundary margins around components.
        </Text>
        <Title variant="h2" component="h2">Considerations</Title>
        <Text>
          Some consumers may want 0 margin, others want larger margins. By adding margins around
          components, you force the consumer to have a negative margin, or to add math to account
          for this margin.
        </Text>
        <Text>
          You are also creating a fragile dependence across components - one that is hard to unwind.
          This does not scale.
        </Text>
        <Title variant="h2" component="h2">Card With Margin Examples</Title>
        <Text>
          To demonstrate how a component with boundary margins affect composability, consider these
          code samples.
        </Text>
        <Title variant="h3" component="h3">Card With Bottom Margin</Title>
        <CodeBlock codeSample={BOUNDARY_MARGINS_CODE_SAMPLES.CardWithMargins} />
        <Title variant="h3" component="h3">Stack of Margined Cards</Title>
        <Text>Note that there is extra space after the two cards.</Text>
        <CodeBlock codeSample={BOUNDARY_MARGINS_CODE_SAMPLES.StackOfMarginedCards} />
        <ExampleComponentWrapper>
          <StackOfMarginedCards />
        </ExampleComponentWrapper>
        <Title variant="h3" component="h3">Stack of Margined Cards With A Hack</Title>
        <Text>
          We could hack the margin in the caller, with a fragile coupling the two components. Note
          the extra <Code>Box marginBottom</Code> with <Code>-2</Code> to compensate for{' '}
          <Code>CardWithMargins</Code>.
        </Text>
        <CodeBlock codeSample={BOUNDARY_MARGINS_CODE_SAMPLES.StackOfColumnFixedMarginedCards} />
        <ExampleComponentWrapper>
          <StackOfColumnFixedMarginedCards />
        </ExampleComponentWrapper>
        <WarningLine>
          This is a hack, and doesn&apos;t work when using a <Code>row</Code> layout.
        </WarningLine>
        <CodeBlock codeSample={BOUNDARY_MARGINS_CODE_SAMPLES.UnfixableResponsiveRowCards} />
        <ExampleComponentWrapper>
          <UnfixableResponsiveRowCards />
        </ExampleComponentWrapper>
        <Title variant="h3" component="h3">Example of Problems with Responsive Margined Cards</Title>
        <Text>Four layout variants with problematic spacing.</Text>
        <CodeBlock codeSample={BOUNDARY_MARGINS_CODE_SAMPLES.StackOfResponsiveMarginedCards} />
        <WarningLine>
          <Code>direction=&quot;column&quot;</Code> has extra spacing
        </WarningLine>
        <ExampleComponentWrapper>
          <StackOfResponsiveMarginedCards direction="column" />
        </ExampleComponentWrapper>
        <WarningLine>
          <Code>direction=&quot;column-reverse&quot;</Code> has extra spacing in a different place.
        </WarningLine>
        <ExampleComponentWrapper>
          <StackOfResponsiveMarginedCards direction="column-reverse" />
        </ExampleComponentWrapper>
        <WarningLine>
          <Code>direction=&quot;row&quot;</Code> and <Code>direction=&quot;row-reverse&quot;</Code>{' '}
          has uneven layout
        </WarningLine>
        <ExampleComponentWrapper>
          <StackOfResponsiveMarginedCards direction="row" />
        </ExampleComponentWrapper>
        <ExampleComponentWrapper>
          <StackOfResponsiveMarginedCards direction="row-reverse" />
        </ExampleComponentWrapper>

        <Title variant="h2" component="h2">Solution - Move Spacing to the Layout</Title>
        <Text>
          The solution to these problems is to remove boundary spacing from composable components.
          Move spacing to the layout.
        </Text>
        <Title variant="h3" component="h3">A simple card</Title>
        <Text>Note - this component has no added margin.</Text>
        <CodeBlock codeSample={BOUNDARY_MARGINS_CODE_SAMPLES.SimpleCard} />
        <Title variant="h3" component="h3">A stack of spaced cards.</Title>
        <CodeBlock codeSample={BOUNDARY_MARGINS_CODE_SAMPLES.SpacingExample} />
        <ExampleComponentWrapper>
          <StackOfSimpleCards />
        </ExampleComponentWrapper>
        <Title variant="h3" component="h3">A stack of responsive spaced cards.</Title>
        <Text>
          This example shows why spacing belongs to the caller. The <Code>SimpleCard</Code>{' '}
          component is easy to compose in any layout even if the caller decides to lay things out in
          rows.
        </Text>
        <CodeBlock codeSample={BOUNDARY_MARGINS_CODE_SAMPLES.ResponsiveSpacingExample} />
        <Text>Four layout variants.</Text>
        <Text>
          <Code>direction=&quot;column&quot;</Code>
        </Text>
        <ExampleComponentWrapper>
          <StackOfResponsiveCards direction="column" />
        </ExampleComponentWrapper>
        <Text>
          <Code>direction=&quot;row&quot;</Code>
        </Text>
        <ExampleComponentWrapper>
          <StackOfResponsiveCards direction="row" />
        </ExampleComponentWrapper>
        <Text>
          <Code>direction=&quot;row-reverse&quot;</Code>
        </Text>
        <ExampleComponentWrapper>
          <StackOfResponsiveCards direction="row-reverse" />
        </ExampleComponentWrapper>
        <Text>
          <Code>direction=&quot;column-reverse&quot;</Code>
        </Text>
        <ExampleComponentWrapper>
          <StackOfResponsiveCards direction="column-reverse" />
        </ExampleComponentWrapper>
        <Title variant="h2" component="h2">Conclusion</Title>
        <Text>
          I highly recommend creating composable components by eliminating boundary margins and
          spacing.
        </Text>
      </Stack>
    </PostLayout>
  );
}
