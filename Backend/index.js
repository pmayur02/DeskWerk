require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser")
const { connectDB, disconnectDB } = require("./DBConnection/mongodb");
const router = require("./Routers/index");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser())
app.use("/",router);

app.get("/health", (_, res) => {
  res.status(200).send("OK");
});

const startServer = async () => {
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

  const shutdown = async () => {
    console.log("Shutting down...");
    server.close(async () => {
      await disconnectDB();
      console.log("MongoDB connection closed");
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
};

startServer();
