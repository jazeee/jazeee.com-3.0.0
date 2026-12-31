import { Span } from 'src/components/Span';
import { Text } from 'src/components/Typography/Text';

interface IPostDefinition {
  name: string;
  description: string;
}
export function PostDefinitionBlock(props: IPostDefinition) {
  const { name, description } = props;
  return (
    <Text>
      <Span
        sx={{
          color: (theme) => theme.typography.h1.color,
        }}
      >
        <b>{name}</b>
      </Span>
      : {description}
    </Text>
  );
}
