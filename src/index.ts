import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

type User = {
    id: number
    name: string
    email: string
    age: number
}


const users: User[] = [
    {
        id: 1,
        name: "John Doe",
        email: "john.doe@example.com",
        age: 25
    },
    {
        id: 2,
        name: "Jane Doe",
        email: "jane.doe@example.com",
        age: 26
    }
]

const typeDefs = `#graphql
    type User {
        id: ID!
        name: String!
        email: String!
        age: Int!
    }

    type Query {
        users: [User!]!
        userById(id: ID!): User
    }
    
    type Mutation {
        createUser(name: String!, email: String!, age: Int!): User!
    }
`

const resolvers = {
    Query: {
        users: () => users,
        userById: (_: any,  args: {id: number }) => users.find(user => user.id === args.id) ?? null
    },
    Mutation: {
        createUser: (_: any, args: {name: string, email: string, age: number}): User | null => {
            if (!args.name || !args.email || !args.age) return null
            const newUser: User = { 
                id: (users.length + 1),
                name: args.name,
                email: args.email,
                age: args.age
            }
            users.push(newUser)
            return newUser
        }
    }
};

const boostrap = async () => { 
    const server = new ApolloServer({
        typeDefs, 
        resolvers
    })

    const { url } = await startStandaloneServer(server, 
        { listen: { port: 4001 } }
    )

    console.log(`Server is listening on: ${url}`)
}

boostrap()
  .catch(err => console.log('error starting server', err))