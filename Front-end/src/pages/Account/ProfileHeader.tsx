interface ProfileHeaderProps {
  name: string;
  mail: string;
}

const cover_image =
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2000&q=70";

/** Cover banner with the user's initial avatar, name and email. */
function ProfileHeader({ name, mail }: ProfileHeaderProps) {
  const initial = (name || mail || "?").charAt(0).toUpperCase();

  return (
    <div className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative h-56 overflow-hidden rounded-2xl bg-slate-200 sm:h-64">
        <img src={cover_image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
      </div>
      <div className="relative z-10 -mt-14 flex flex-col items-center text-center">
        <span className="flex h-28 w-28 items-center justify-center rounded-full bg-primary text-4xl font-bold text-primary-foreground shadow-lg ring-4 ring-background">
          {initial}
        </span>
        <h1 className="mt-4 text-2xl font-bold text-foreground">{name}</h1>
        <p className="mt-1 text-muted-foreground">{mail}</p>
      </div>
    </div>
  );
}

export default ProfileHeader;
