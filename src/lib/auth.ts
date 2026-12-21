import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins"


// Reuse one MongoClient between invocations (important on Vercel/serverless,
// where every cold start would otherwise open a new connection).
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };

const client =
  globalForMongo.mongoClient ??
  new MongoClient(process.env.MONGODB_URI as string, {
    // Fail in 10s instead of 30s when Atlas is unreachable / not allowlisted.
    serverSelectionTimeoutMS: 10_000,
    // Vercel runs many small instances and the Atlas M0 cluster caps connections:
    // one shared client per instance with a tiny pool and short idle timeout.
    maxPoolSize: 2,
    minPoolSize: 0,
    maxIdleTimeMS: 30_000,
  });
globalForMongo.mongoClient = client;

const db = client.db("blood-donation-app");

// The Express API verifies these two values, so both apps must agree on them.
export const JWT_ISSUER = process.env.BETTER_AUTH_URL || "http://localhost:3000";
export const JWT_AUDIENCE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const auth = betterAuth({
   plugins: [
        jwt({
          jwt: {
            issuer: JWT_ISSUER,
            audience: JWT_AUDIENCE,
            expirationTime: "7d",
            // sub (user id) is added automatically; keep the rest small and explicit.
            definePayload: ({ user }) => ({
              email: user.email,
              name: user.name,
              role: user.role || "donor",
            }),
          },
        }),
    ],
  emailAndPassword: {
    enabled: true,
  },

  database: mongodbAdapter(db, {
    client,
  }),

  user: {
    additionalFields: {
      // Every new account starts as a donor.
      // `input: false` means the client cannot choose its own role at signup.
      role: {
        type: "string",
        required: false,
        defaultValue: "donor",
        input: false,
      },
      // Profile fields - editable from the profile page.
      bloodGroup: { type: "string", required: false, input: true },
      district: { type: "string", required: false, input: true },
      upazila: { type: "string", required: false, input: true },
    },
  },
});
