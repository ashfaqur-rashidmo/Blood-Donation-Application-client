import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db("blood-donation-app");

export const auth = betterAuth({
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
