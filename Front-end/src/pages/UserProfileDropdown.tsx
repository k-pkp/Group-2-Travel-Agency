import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Search, UserRound } from "lucide-react";
import Cookies from "js-cookie";

interface UserProfileDropdownProps {
  user: { Email?: string; username?: string; UserType?: string } | null;
  onClose: () => void;
}

/** Account menu under the header avatar: profile, browse and log out. */
function UserProfileDropdown({ user, onClose }: UserProfileDropdownProps) {
  const navigate = useNavigate();
  const menu_ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    /** Closes the menu on Escape or on a click outside it. */
    const handle_dismiss = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent) {
        if (event.key === "Escape") onClose();
        return;
      }
      if (menu_ref.current && !menu_ref.current.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handle_dismiss);
    document.addEventListener("keydown", handle_dismiss);
    return () => {
      document.removeEventListener("mousedown", handle_dismiss);
      document.removeEventListener("keydown", handle_dismiss);
    };
  }, [onClose]);

  /** Clears the stored session and returns to the login page. */
  const handle_logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userId");
    Cookies.remove("userId", { path: "/" });
    onClose();
    navigate("/Login");
  };

  /** Closes the menu and opens another page. */
  const go_to = (path: string) => {
    onClose();
    navigate(path);
  };

  const item_class =
    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-foreground transition hover:bg-secondary";

  return (
    <div
      ref={menu_ref}
      role="menu"
      className="absolute right-0 mt-2 w-64 rounded-xl border border-border bg-white p-2 shadow-xl shadow-slate-900/10"
    >
      {user && (
        <div className="border-b border-border px-3 pb-3 pt-1">
          <p className="truncate text-sm font-semibold text-foreground">{user.username || user.Email}</p>
          {user.UserType && <p className="text-xs text-muted-foreground">{user.UserType} account</p>}
        </div>
      )}
      <div className="pt-2">
        <button role="menuitem" onClick={() => go_to("/Account")} className={item_class}>
          <UserRound className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          My account
        </button>
        <button role="menuitem" onClick={() => go_to("/search")} className={item_class}>
          <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          Find stays
        </button>
        <button role="menuitem" onClick={handle_logout} className={`${item_class} text-rose-600 hover:bg-rose-50`}>
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Log out
        </button>
      </div>
    </div>
  );
}

export default UserProfileDropdown;
