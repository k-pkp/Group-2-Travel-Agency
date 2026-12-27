import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Hotel, LogIn } from "lucide-react";
import UserProfileDropdown from "./UserProfileDropdown";

type StoredUser = {
  UserID?: number;
  UserType?: string;
  Email?: string;
  username?: string;
  avatarUrl?: string;
};

/** Reads the logged-in user saved by the login form, or null when signed out. */
function read_stored_user(): StoredUser | null {
  try {
    const saved = localStorage.getItem("user");
    return saved ? (JSON.parse(saved) as StoredUser) : null;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
}

/** Sticky top bar with the brand, main links and the account button. */
function Header() {
  const navigate = useNavigate();
  const [is_dropdown_open, set_is_dropdown_open] = useState(false);
  const [user, set_user] = useState<StoredUser | null>(null);

  useEffect(() => {
    set_user(read_stored_user());
  }, []);

  const display_name = user?.username || user?.Email || "Traveler";
  const initial = display_name.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 rounded-md" aria-label="Travelokè home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Hotel className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Travelok<span className="text-primary">è</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex" aria-label="Main">
          <Link to="/search" className="transition-colors hover:text-foreground">Find stays</Link>
          <a href="/#destinations" className="transition-colors hover:text-foreground">Destinations</a>
          <a href="/#why-traveloke" className="transition-colors hover:text-foreground">Why us</a>
          <Link to="/Member" className="transition-colors hover:text-foreground">Team</Link>
        </nav>

        <div className="relative">
          {user ? (
            <>
              <button
                className="flex h-10 items-center gap-2 rounded-full border border-border bg-white pl-1 pr-3 text-sm font-medium text-foreground shadow-sm transition hover:shadow-md"
                onClick={() => set_is_dropdown_open(!is_dropdown_open)}
                aria-expanded={is_dropdown_open}
                aria-haspopup="menu"
                aria-label="Open account menu"
              >
                {user.avatarUrl ? (
                  <img src={user.avatarUrl} alt="" className="h-8 w-8 rounded-full object-cover" />
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    {initial}
                  </span>
                )}
                <span className="hidden max-w-[10rem] truncate sm:inline">{display_name}</span>
              </button>
              {is_dropdown_open && (
                <UserProfileDropdown user={user} onClose={() => set_is_dropdown_open(false)} />
              )}
            </>
          ) : (
            <button
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
              onClick={() => navigate("/Login")}
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Log in
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
