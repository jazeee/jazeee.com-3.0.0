import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Title } from 'src/components/Typography/Title';
import { Text } from 'src/components/Typography/Text';
import { ReactNode } from 'react';

import { InternalLink } from 'src/components/Links';
import { Spacer } from 'src/components/Spacers/Spacer';
import { ILayoutProps, Layout } from 'src/Layouts/Layout';

interface Props {
  layoutProps: Omit<ILayoutProps, 'children'>;
  breadcrumbName: string;
  headlineProps: {
    title: ReactNode;
    subtitle?: ReactNode;
    date: string;
  };
  children: ReactNode;
}

export function PostLayout(props: Props) {
  const { layoutProps, breadcrumbName, headlineProps, children } = props;
  return (
    <Layout {...layoutProps}>
      <Container maxWidth="md">
        <Breadcrumbs aria-label="breadcrumb" separator=">">
          <InternalLink underline="hover" to="/posts">
            Articles
          </InternalLink>
          <Typography color="text.primary">{breadcrumbName}</Typography>
        </Breadcrumbs>
        <Box
          sx={{
            margin: {
              xs: 0,
              sm: 4,
            },
          }}
        >
          <Stack spacing={1}>
            <Title variant="h1" component="h1">
              {headlineProps.title}
            </Title>
            {headlineProps.subtitle && (
              <Text variant="subtitle1">
                {headlineProps.subtitle}
              </Text>
            )}
            <Text variant="subtitle1">
              {headlineProps.date}
            </Text>
            <Spacer height={1} />
            <Divider />
            <Spacer height={2} />
            {children}
          </Stack>
        </Box>
      </Container>
    </Layout>
  );
}
