import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { seedDefaultCategories } from "./utils/seedCategories.js";

async function startServer() {
  try {
    const conn = await connectDB();
    if (conn) {
      await seedDefaultCategories();
    }
  } catch (error) {
    console.warn(
      "[Findora] Continuing server startup without active DB connection:",
      error.message
    );
  }

  app.listen(env.port, () => {
    console.log(
      `Findora server running on http://localhost:${env.port} (${env.nodeEnv})`
    );
  });
}

startServer();
