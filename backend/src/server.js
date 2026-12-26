import dotenv from "dotenv";

dotenv.config({ path: "./src/.env" });

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to MongoDB before starting the server
    await connectDB();

    // Start Express server
    app.listen(PORT, () => {
      console.log(`Gymora server running on port ${PORT}`);

      console.log(
        `API Base URL: http://localhost:${PORT}/api`
      );
    });

  } catch (error) {
    console.error(
      "Server Startup Failed:",
      error.message
    );

    process.exit(1);
  }
};

startServer();