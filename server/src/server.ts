import "dotenv/config";
import app from "./app.js";

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log("----------------------------------");
  console.log(" NORTHSTAR AI CAREER PLATFORM");
  console.log("----------------------------------");
  console.log(`Backend running: http://localhost:${PORT}`);
  console.log(`Health API: http://localhost:${PORT}/api/health`);
});
