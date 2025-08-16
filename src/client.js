import { createClient } from "@supabase/supabase-js";

const URL = 'https://nxxheonlwiklamqutsie.supabase.co'
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im54eGhlb25sd2lrbGFtcXV0c2llIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUyNzMwOTEsImV4cCI6MjA3MDg0OTA5MX0.tNYAvFH-OJ0RYQJy5WxArOYBMJhyZAhFLIGm3VLSpik'
export const supabase = createClient(URL, API_KEY)