import express from "express";
const app = express();
const PORT = 8000;
// Middleware
app.use(express.json());
// Hello World API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Hello World from Node.js TypeScript API!"
    });
});
// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map