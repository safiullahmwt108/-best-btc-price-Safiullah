import express from "express";

export const app = express();

// Only define global middlewares here
app.use(express.json());
