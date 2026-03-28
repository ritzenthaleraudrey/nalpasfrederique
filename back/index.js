import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import { ApolloServer } from "@apollo/server";
import { typeDefs, resolvers } from "./schema.js";

const PORT = 4000;
const MONGO_URI = "mongodb+srv://ritzenthaleraudrey_db_user:m6YHIjMHDDhHHImx@cluster0.a0swzb0.mongodb.net/"; // adapte le nom de ta base

async function startServer() {
  const app = express();
  app.use(cors());
  app.use(bodyParser.json());

  await mongoose.connect(MONGO_URI);
  console.log("✅ Connecté à MongoDB");

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  // Middleware "manuel" compatible sans dépendance extra
  app.use("/graphql", async (req, res, next) => {
    try {
      const response = await server.executeHTTPGraphQLRequest({
        httpGraphQLRequest: {
          method: req.method,
          headers: req.headers,
          body: req.body,
          search: req.url.split("?")[1],
        },
        context: async () => ({}),
      });
      res.status(200).json(response.body.singleResult);
    } catch (e) {
      next(e);
    }
  });

  app.listen(PORT, () => {
    console.log(`🚀 Serveur GraphQL sur http://localhost:${PORT}/graphql`);
  });
}

startServer();
