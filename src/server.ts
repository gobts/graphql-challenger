import { ApolloServer } from '@apollo/server';
import { typeDefs } from './graphql/typeDefs';
import { resolvers } from './graphql/resolvers';

export const createServer = (): ApolloServer =>
  new ApolloServer({ typeDefs, resolvers });
