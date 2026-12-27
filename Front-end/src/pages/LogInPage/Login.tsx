import { Link } from "react-router-dom";
import { ArrowLeft, Hotel } from "lucide-react";
import { LoginForm } from "@/components/auth/LoginForm";

const side_image =
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=75";

/** Split-screen login page: form on the left, travel photo on the right. */
function Login() {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <div className="flex flex-col px-4 py-8 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2" aria-label="Travelokè home">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Hotel className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xl font-bold tracking-tight text-foreground">
              Travelok<span className="text-primary">è</span>
            </span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
        <main className="mx-auto flex w-full max-w-md flex-1 items-center py-10">
          <LoginForm />
        </main>
      </div>

      <div className="relative hidden lg:block">
        <img src={side_image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
        <blockquote className="absolute inset-x-12 bottom-12 text-white">
          <p className="text-2xl font-semibold leading-snug">
            “Booked a last-minute beach villa in two taps. The price I saw was the price I paid.”
          </p>
          <footer className="mt-3 text-sm text-slate-300">Sample guest review</footer>
        </blockquote>
      </div>
    </div>
  );
}

export default Login;
