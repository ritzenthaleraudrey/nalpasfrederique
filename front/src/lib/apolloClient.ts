import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

export const client = new ApolloClient({
  link: new HttpLink({
    uri: '[localhost](http://localhost:4000/graphql)', // ton backend
  }),
  cache: new InMemoryCache(),
});
