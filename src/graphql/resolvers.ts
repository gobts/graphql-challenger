import { users } from '../data/users';
import { User } from '../types/user';

const DEFAULT_LIMIT = 10;

export const resolvers = {
  Query: {
    listUsers: (_: unknown, args: { limit?: number }): User[] => {
      const { limit } = args;
      return limit ? users.slice(0, limit) : users.slice(0, DEFAULT_LIMIT);
    },
    getUser: (_: unknown, args: { id: string }): User | null => {
      return users.find((user) => user.id === Number(args.id)) ?? null;
    },
  },
};
