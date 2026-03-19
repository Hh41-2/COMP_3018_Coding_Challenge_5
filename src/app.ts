import express, { Express } from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import setupSwagger from "../src/config/swagger";
import resourceRoutes from "./api/v1/routes/resourceRoutes";
import { getHelmetConfig } from "../src/config/helmetConfig";
import cors from "cors";


// Load environment variables BEFORE your internal imports!
dotenv.config();

// Initialize Express application
const app: Express = express();

// Apply basic Helmet security
app.use(helmet());

app.use(express.json());
app.use(getHelmetConfig());
app.use(cors());

// Define a route
app.get("/", (req, res) => {
    res.send("Hello, World!");
});

// Setup Swagger
setupSwagger(app);


app.use("/api/v1", resourceRoutes);

export default app;