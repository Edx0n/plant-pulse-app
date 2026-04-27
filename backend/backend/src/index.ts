import app from "./app.js";

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`[Plant Pulse] Backend running at http://localhost:${PORT}`);
});