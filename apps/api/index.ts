import express from 'express';
const app = express();
app.use(express.json());
const port = process.env.PORT || 3001;
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`API server is running on http://localhost:${port}`);
});




// Authenticated routes
app.post("/website");               // Create website
app.get("/status/:websiteId");      // Get website status

// Public routes
app.post("/user/signup");           // User signup
app.post("/user/signin");           // User signin

app.listen(process.env.PORT || 3001, () => {
  console.log("✅ API running on port 3001");
});
