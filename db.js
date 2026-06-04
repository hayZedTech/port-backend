import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

// Ensure these variables are named exactly like this in your Render dashboard environment variables
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY; // Use Service Role Key for secure server-side writes

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Critical Error: Missing Supabase URL or Service Role Key in environment variables.");
}

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;