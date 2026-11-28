import { z } from "zod";

const envSchema = z.object({
  VITE_APPWRITE_URL: z
    .string()
    .min(1, "VITE_APPWRITE_URL is required.")
    .url()
    .default("https://fra.cloud.appwrite.io/v1"),
  VITE_APPWRITE_PROJECT_ID: z.string().min(1, "VITE_APPWRITE_PROJECT_ID is required."),
  VITE_APPWRITE_DATABASE_ID: z.string().min(1, "VITE_APPWRITE_DATABASE_ID is required."),
  VITE_APPWRITE_COLLECTION_ID: z.string().min(1, "VITE_APPWRITE_COLLECTION_ID is required."),
  VITE_APPWRITE_BUCKET_ID: z.string().min(1, "VITE_APPWRITE_BUCKET_ID is required."),
});

const rawEnv = {
  VITE_APPWRITE_URL: import.meta.env.VITE_APPWRITE_URL,
  VITE_APPWRITE_PROJECT_ID: import.meta.env.VITE_APPWRITE_PROJECT_ID,
  VITE_APPWRITE_DATABASE_ID: import.meta.env.VITE_APPWRITE_DATABASE_ID,
  VITE_APPWRITE_COLLECTION_ID: import.meta.env.VITE_APPWRITE_COLLECTION_ID,
  VITE_APPWRITE_BUCKET_ID: import.meta.env.VITE_APPWRITE_BUCKET_ID,
};

const parseResult = envSchema.safeParse(rawEnv);

if (!parseResult.success) {
  console.warn("Invalid or missing environment variables:", parseResult.error.format());
}

const safeData = parseResult.success
  ? parseResult.data
  : {
      VITE_APPWRITE_URL: String(rawEnv.VITE_APPWRITE_URL || "https://fra.cloud.appwrite.io/v1"),
      VITE_APPWRITE_PROJECT_ID: String(rawEnv.VITE_APPWRITE_PROJECT_ID || ""),
      VITE_APPWRITE_DATABASE_ID: String(rawEnv.VITE_APPWRITE_DATABASE_ID || ""),
      VITE_APPWRITE_COLLECTION_ID: String(rawEnv.VITE_APPWRITE_COLLECTION_ID || ""),
      VITE_APPWRITE_BUCKET_ID: String(rawEnv.VITE_APPWRITE_BUCKET_ID || ""),
    };

const conf = Object.freeze({
  appwriteUrl: safeData.VITE_APPWRITE_URL,
  appwriteProjectId: safeData.VITE_APPWRITE_PROJECT_ID,
  appwriteDatabaseId: safeData.VITE_APPWRITE_DATABASE_ID,
  appwriteCollectionId: safeData.VITE_APPWRITE_COLLECTION_ID,
  appwriteBucketId: safeData.VITE_APPWRITE_BUCKET_ID,
  isConfigured: Boolean(
    safeData.VITE_APPWRITE_PROJECT_ID &&
    safeData.VITE_APPWRITE_DATABASE_ID &&
    safeData.VITE_APPWRITE_COLLECTION_ID &&
    safeData.VITE_APPWRITE_BUCKET_ID
  ),
});

export default conf;
