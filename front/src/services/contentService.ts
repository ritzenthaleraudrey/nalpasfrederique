import { request, gql } from "graphql-request";

const endpoint = import.meta.env.VITE_API_URL;

export const getItems = async (type: string) => {
  const query = gql`
    query ($type: String!) {
      items(type: $type) {
        id
        title
        description
        createdAt
      }
    }
  `;

  return request(endpoint, query, { type });
};

export const createItem = async (type: string, input: any) => {
  const mutation = gql`
    mutation ($type: String!, $input: ContentInput!) {
      createItem(type: $type, input: $input) {
        id
      }
    }
  `;

  return request(endpoint, mutation, { type, input });
};

export const updateItem = async (id: string, input: any) => {
  const mutation = gql`
    mutation ($id: ID!, $input: ContentInput!) {
      updateItem(id: $id, input: $input) {
        id
      }
    }
  `;

  return request(endpoint, mutation, { id, input });
};

export const deleteItem = async (id: string) => {
  const mutation = gql`
    mutation ($id: ID!) {
      deleteItem(id: $id)
    }
  `;

  return request(endpoint, mutation, { id });
}