import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2, Mail, LockKeyhole } from "lucide-react";
import { toast } from "sonner";
import Cookies from "js-cookie";
import { API_BASE } from "@/lib/api";
import { DEMO_ACCOUNTS } from "@/lib/demoData";

type LoginResponse = {
  UserID?: number;
  UserType?: string;
  Email?: string;
  error?: string;
};

/** Saves the logged-in user the same way the rest of the app expects to read it. */
function store_session(user: LoginResponse): void {
  const user_id = String(user.UserID);
  Cookies.set("userId", user_id, { path: "/", sameSite: "strict" });
  localStorage.setItem("userId", user_id);
  localStorage.setItem("user", JSON.stringify(user));
}

/** Email + password form that logs in through POST /login. */
export function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const return_path = (location.state as { from?: string } | null)?.from || "/";

  const [email, set_email] = useState("");
  const [password, set_password] = useState("");
  const [show_password, set_show_password] = useState(false);
  const [is_submitting, set_is_submitting] = useState(false);
  const [error_message, set_error_message] = useState("");

  /** Sends the credentials, stores the session and returns to the page the user came from. */
  const log_in = async (login_email: string, login_password: string) => {
    set_is_submitting(true);
    set_error_message("");
    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: login_email.trim(), password: login_password }),
      });
      const data: LoginResponse = await response.json();
      if (!response.ok || !data.UserID) {
        set_error_message(data.error || "Email or password is incorrect.");
        set_password("");
        return;
      }
      store_session(data);
      toast.success("Welcome back!");
      navigate(return_path, { replace: true });
    } catch {
      set_error_message("Could not reach the server. Please try again.");
    } finally {
      set_is_submitting(false);
    }
  };

  /** Handles the form submit event. */
  const handle_submit = (event: FormEvent) => {
    event.preventDefault();
    log_in(email, password);
  };

  /** Fills the form with a demo account and logs in with it. */
  const use_demo_account = (demo_email: string, demo_password: string) => {
    set_email(demo_email);
    set_password(demo_password);
    log_in(demo_email, demo_password);
  };

  const input_class =
    "h-12 w-full rounded-xl border border-input bg-white pl-11 pr-4 text-base text-foreground outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <form onSubmit={handle_submit} className="w-full" noValidate>
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back</h1>
      <p className="mt-2 text-muted-foreground">Log in to manage your trips and saved cards.</p>

      <div className="mt-8 space-y-5">
        <div>
          <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-foreground">
            Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => set_email(event.target.value)}
              placeholder="you@example.com"
              required
              className={input_class}
            />
          </div>
        </div>

        <div>
          <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-foreground">
            Password
          </label>
          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="login-password"
              type={show_password ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) => set_password(event.target.value)}
              placeholder="Your password"
              required
              className={`${input_class} pr-12`}
              aria-describedby={error_message ? "login-error" : undefined}
            />
            <button
              type="button"
              onClick={() => set_show_password(!show_password)}
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-foreground"
              aria-label={show_password ? "Hide password" : "Show password"}
            >
              {show_password ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {error_message && (
          <p id="login-error" role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
            {error_message}
          </p>
        )}

        <button
          type="submit"
          disabled={is_submitting || !email || !password}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-base font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {is_submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {is_submitting ? "Logging in…" : "Log in"}
        </button>
      </div>

      <div className="mt-8 rounded-2xl border border-dashed border-primary/40 bg-secondary/60 p-4">
        <p className="text-sm font-semibold text-foreground">Try a demo account</p>
        <p className="mt-1 text-xs text-muted-foreground">No sign-up needed. Admin can add, edit and delete hotels.</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {DEMO_ACCOUNTS.map((account) => (
            <button
              key={account.email}
              type="button"
              disabled={is_submitting}
              onClick={() => use_demo_account(account.email, account.password)}
              className="rounded-lg border border-input bg-white px-3 py-2 text-left transition hover:border-primary disabled:opacity-60"
            >
              <span className="block text-sm font-semibold text-foreground">{account.label}</span>
              <span className="block truncate text-xs text-muted-foreground">{account.email}</span>
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}
