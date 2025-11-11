import cookieParser from "cookie-parser";
import express from "express";
import morgan from "morgan";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credential: true,
  })
);

app.use(express.json());
app.use(cookieParser);
app.use(morgan)

export default app;
