import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

/**
 * Apollo Client 4.2+ requires default options that affect result shape to be
 * declared through module augmentation, so the runtime behaviour and the types
 * stay in sync across every hook and query.
 */
declare module "@apollo/client" {
  /* eslint-disable @typescript-eslint/no-namespace -- Apollo's augmentation contract requires namespaces */
  namespace ApolloClient {
    namespace DeclareDefaultOptions {
      interface WatchQuery {
        errorPolicy: "all";
      }
      interface Query {
        errorPolicy: "all";
      }
    }
  }
  /* eslint-enable @typescript-eslint/no-namespace */
}

/**
 * Apollo Client instance for GraphQL API communication.
 * Configured with GRAPHQL_URL env variable and cache-first strategy.
 *
 * Used by getData() service to fetch dashboard data when backend is available.
 * Falls back to mock data if GRAPHQL_URL is not configured (standalone mode).
 */
export const client = new ApolloClient({
  link: new HttpLink({ uri: process.env.GRAPHQL_URL, credentials: "include" }),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: "cache-first",
      nextFetchPolicy: "cache-first",
      errorPolicy: "all",
    },
    query: {
      fetchPolicy: "cache-first",
      errorPolicy: "all",
    },
  },
});
