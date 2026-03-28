import { gql } from "graphql-tag";
import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  name: { type: String, required: true },
  url: { type: String, required: true },
  description: String,
});

const gallerySchema = new mongoose.Schema({
  name: { type: String, required: true },
  url: { type: String, required: true },
  description: String,
});

const presseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  url: { type: String, required: true },
  description: String,
});

const agendaSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
});

const Video = mongoose.model("Video", videoSchema);
const Gallery = mongoose.model("Gallery", gallerySchema);
const Presse = mongoose.model("Presse", presseSchema);
const Agenda = mongoose.model("Agenda", agendaSchema);

export const typeDefs = gql`
  type Video {
    id: ID!
    name: String!
    url: String!
    description: String
  }

  type Gallery {
    id: ID!
    name: String!
    url: String!
    description: String
  }

  type Presse {
    id: ID!
    name: String!
    url: String!
    description: String
  }

  type Agenda {
    id: ID!
    name: String!
    description: String
  }

  type Query {
    videos: [Video!]!
    video(id: ID!): Video
    galleries: [Gallery!]!
    gallery(id: ID!): Gallery
    presses: [Presse!]!
    presse(id: ID!): Presse
    agendas: [Agenda!]!
    agenda(id: ID!): Agenda
  }

  input ContentInput {
    name: String!
    url: String
    description: String
  }

  type Mutation {
    createVideo(input: ContentInput!): Video!
    updateVideo(id: ID!, input: ContentInput!): Video!
    deleteVideo(id: ID!): Boolean!

    createGallery(input: ContentInput!): Gallery!
    updateGallery(id: ID!, input: ContentInput!): Gallery!
    deleteGallery(id: ID!): Boolean!

    createPresse(input: ContentInput!): Presse!
    updatePresse(id: ID!, input: ContentInput!): Presse!
    deletePresse(id: ID!): Boolean!

    createAgenda(name: String!, description: String): Agenda!
    updateAgenda(id: ID!, name: String, description: String): Agenda!
    deleteAgenda(id: ID!): Boolean!
  }
`;

export const resolvers = {
  Query: {
    videos: async () => await Video.find(),
    video: async (_, { id }) => await Video.findById(id),

    galleries: async () => await Gallery.find(),
    gallery: async (_, { id }) => await Gallery.findById(id),

    presses: async () => await Presse.find(),
    presse: async (_, { id }) => await Presse.findById(id),

    agendas: async () => await Agenda.find(),
    agenda: async (_, { id }) => await Agenda.findById(id),
  },
  Mutation: {
    createVideo: async (_, { input }) => await Video.create(input),
    updateVideo: async (_, { id, input }) =>
      await Video.findByIdAndUpdate(id, input, { new: true }),
    deleteVideo: async (_, { id }) =>
      (await Video.findByIdAndDelete(id)) ? true : false,

    createGallery: async (_, { input }) => await Gallery.create(input),
    updateGallery: async (_, { id, input }) =>
      await Gallery.findByIdAndUpdate(id, input, { new: true }),
    deleteGallery: async (_, { id }) =>
      (await Gallery.findByIdAndDelete(id)) ? true : false,

    createPresse: async (_, { input }) => await Presse.create(input),
    updatePresse: async (_, { id, input }) =>
      await Presse.findByIdAndUpdate(id, input, { new: true }),
    deletePresse: async (_, { id }) =>
      (await Presse.findByIdAndDelete(id)) ? true : false,

    createAgenda: async (_, { name, description }) =>
      await Agenda.create({ name, description }),
    updateAgenda: async (_, { id, name, description }) =>
      await Agenda.findByIdAndUpdate(id, { name, description }, { new: true }),
    deleteAgenda: async (_, { id }) =>
      (await Agenda.findByIdAndDelete(id)) ? true : false,
  },
};
