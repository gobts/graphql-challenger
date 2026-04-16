import { ApolloServer } from '@apollo/server';
import assert from 'node:assert';
import { createServer } from '../server';

type GraphQLData = Record<string, unknown>;

describe('GraphQL API', () => {
  let server: ApolloServer;

  beforeAll(async () => {
    server = createServer();
    await server.start();
  });

  afterAll(async () => {
    await server.stop();
  });

  describe('getUser', () => {
    it('returns a user by ID', async () => {
      const { body } = await server.executeOperation({
        query: '{ getUser(id: "1") { id name email age } }',
      });

      assert(body.kind === 'single');
      const data = body.singleResult.data as GraphQLData;
      expect(body.singleResult.errors).toBeUndefined();
      expect(data.getUser).toMatchObject({
        id: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        age: 25,
      });
    });

    it('returns null when user does not exist', async () => {
      const { body } = await server.executeOperation({
        query: '{ getUser(id: "999") { id name email age } }',
      });

      assert(body.kind === 'single');
      const data = body.singleResult.data as GraphQLData;
      expect(body.singleResult.errors).toBeUndefined();
      expect(data.getUser).toBeNull();
    });
  });

  describe('listUsers', () => {
    it('returns all users', async () => {
      const { body } = await server.executeOperation({
        query: '{ listUsers { id name email age } }',
      });

      assert(body.kind === 'single');
      const data = body.singleResult.data as GraphQLData;
      expect(body.singleResult.errors).toBeUndefined();
      expect((data.listUsers as unknown[]).length).toBeGreaterThanOrEqual(2);
    });

    it('returns a limited number of users when limit is provided', async () => {
      const { body } = await server.executeOperation({
        query: '{ listUsers(limit: 1) { id name email } }',
      });

      assert(body.kind === 'single');
      const data = body.singleResult.data as GraphQLData;
      expect(body.singleResult.errors).toBeUndefined();
      expect(data.listUsers as unknown[]).toHaveLength(1);
    });
  });

  describe('Schema validation', () => {
    it('returns a validation error when querying a non-existent field', async () => {
      const { body } = await server.executeOperation({
        query: '{ listUsers { id name nonExistentField } }',
      });

      assert(body.kind === 'single');
      expect(body.singleResult.errors).toBeDefined();
      expect(body.singleResult.errors!.length).toBeGreaterThan(0);
    });
  });

  describe('Performance', () => {
    it('resolves listUsers in under 100ms', async () => {
      const start = performance.now();

      await server.executeOperation({
        query: '{ listUsers { id name email } }',
      });

      expect(performance.now() - start).toBeLessThan(100);
    });
  });

  describe('Security', () => {
    it('rejects queries with non-existent fields', async () => {
      const { body } = await server.executeOperation({
        query: '{ getUser(id: "1") { id name nonExistentField } }',
      });

      assert(body.kind === 'single');
      expect(body.singleResult.errors).toBeDefined();
      expect(body.singleResult.errors!.length).toBeGreaterThan(0);
    });
  });
});
