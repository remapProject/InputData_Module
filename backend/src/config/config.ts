export const {
  PORT = 5000,
  MONGO_URI = "mongodb://localhost:27017/remap_db",
  JWT_SECRET = "default_secret_key",
  FRONTEND_URL = "http://localhost:5173/inputdata",
  FRONTEND_BASE_URL = "",
  COLLECTION_LIFESPAN = 30,
  AWS_REGION = "us-east-1",
  AWS_SES_ACCESS_KEY_ID = "default_access_key_id",
  AWS_SES_SECRET_ACCESS_KEY = "default_secret_access_key",
  AWS_SES_EMAIL = "default_email",
} = process.env;

export const FINAL_FRONTEND_BASE_URL =
  FRONTEND_BASE_URL || FRONTEND_URL.replace(/\/inputdata$/, "");
