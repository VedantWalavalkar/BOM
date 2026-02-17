import express from "express";
import routes from "./routes/index.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// API routes first
app.use("/", routes);

// Serve React build
const frontendPath = path.join(__dirname, "../dashboard/dist");
app.use(express.static(frontendPath));

// ✅ Express 5 safe fallback
app.use((req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
