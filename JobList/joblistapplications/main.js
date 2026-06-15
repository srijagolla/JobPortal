import dotenv from "dotenv";
import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import jobApplicationRouter from "./controller/jobApplicationController.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
    res.send("Job Application Server Running");
});

app.use(
    "/jobapplication",
    jobApplicationRouter
);

const PORT = process.env.PORT || 8002;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
