
import express from "express";
import type { Request, Response } from "express";

const app = express();

const PORT: number = 8000;

// Middleware
app.use(express.json());

// Hello World API
app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "Hello World from Node.js TypeScript API!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
