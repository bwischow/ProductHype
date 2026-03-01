import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import apiRouter from "./routes/apiRoutes.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(cors());
app.use(express.json());
app.use("/api", apiRouter);

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
