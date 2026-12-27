/**
 * Base URL of the Express backend.
 * Override it with VITE_API_URL in Front-end/.env (see .env.example).
 */
export const API_BASE: string =
  import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "http://localhost:8081";

/**
 * Demo mode decides where API calls are answered:
 *  - "auto"  (default) try the real backend first, fall back to built-in demo data if it is unreachable
 *  - "true"  always use the built-in demo data (used for the static GitHub Pages build)
 *  - "false" never use demo data
 */
export const DEMO_MODE: "auto" | "true" | "false" =
  (import.meta.env.VITE_DEMO_MODE as "auto" | "true" | "false") || "auto";
