import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { admin } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { ac, roles } from "./permissions";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db(process.env.MONGODB_DB_NAME as string);

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },

  plugins: [admin({ ac, roles, defaultRole: "patient" }), nextCookies()],

  user: {
    additionalFields: {
      requestedRole: { type: "string", required: false, input: true },
    },
  },

  session: { expiresIn: 60 * 60 * 24 * 30 }, // 30 দিন
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },

  database: mongodbAdapter(db, {
    client,
  }),
});
