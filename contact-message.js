import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import supabase from "./db.js"; // Importing the updated direct client
import bodyParser from "body-parser";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000; 

const allowedOrigins = [
  "http://localhost:5173",
  "https://port-frontend-u36j.vercel.app",
  "https://azeez-ololade.vercel.app"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = `CORS policy: No access from origin ${origin}`;
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.options("*", cors());
app.use(bodyParser.json());

// Main Form Insertion Endpoint Routing Route
app.post("/app", async (req, res) => {
  const { name, message } = req.body; 

  if (!name || !message) {
    return res.status(400).json({ error: "Missing required fields: name and message." });
  }

  try {
    // Directly target the 'contact_message' table via the API Client Engine
    const { data, error } = await supabase
      .from("contact_message")
      .insert([{ name, message }]);

    if (error) throw error;

    res.json({ success: true, message: "Message saved!" });
  } catch (err) {
    console.error("Supabase API Write Error:", err.message); 
    res.status(500).json({ error: err.message });  
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server safely listening on direct API port: ${PORT}`);
});