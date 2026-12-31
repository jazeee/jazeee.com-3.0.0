
import { Layout } from '../Layouts/Layout';
import { Title } from 'src/components/Typography/Title';
import { Text } from 'src/components/Typography/Text';

function NotFoundPage() {
  return (
    <Layout title="404: Not found" description="An invalid route">
      <Title variant="h1" gutterBottom component="h1">
        NOT FOUND
      </Title>
      <Text>You just hit a route that doesn&#39;t exist... the sadness.</Text>
    </Layout>
  );
}

export default NotFoundPage;
