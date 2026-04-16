export const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int
  }

  type Query {
    listUsers(limit: Int): [User!]!
    getUser(id: ID!): User
  }
`;
