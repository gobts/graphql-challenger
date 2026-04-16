import { startStandaloneServer } from '@apollo/server/standalone';
import { createServer } from './server';

const bootstrap = async (): Promise<void> => {
  const server = createServer();

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });

  console.log(`Server listening on: ${url}`);
};

bootstrap().catch(console.error);