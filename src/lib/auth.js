import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGO_URI);
const db = client.db("user-auth");

const isProd = process.env.NODE_ENV === "production";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,

  trustedOrigins: [
    "http://localhost:3000",
    "https://orvestaglobal.com",
    "https://www.orvestaglobal.com",
    "https://api.orvestaglobal.com",
  ],

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
        input: false,
      },
      phone: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },
  session: {
    additionalFields: ["role"],
  },
  advanced: {
    crossSubDomainCookies: {
      enabled: isProd,
      domain: isProd ? ".orvestaglobal.com" : undefined,
    },
    useSecureCookies: isProd,
  },
  database: mongodbAdapter(db, {
    client,
  }),
});
