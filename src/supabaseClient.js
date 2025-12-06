import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://sdbypbvsbpnjnewvampm.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkYnlwYnZzYnBuam5ld3ZhbXBtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwMzM0NjgsImV4cCI6MjA4MDYwOTQ2OH0.xHhtbCwa6JDbQ5IbGgt5DJxOHlhpaM2I3wYiJ4xlpKI";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);