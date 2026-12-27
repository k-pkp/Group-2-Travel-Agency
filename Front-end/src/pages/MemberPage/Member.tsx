import Header from "../Header";
import Footer from "../Footer";

const members = [
  "Pakkapol Boonluck",
  "Warut Whamkaveephart",
  "Chaiwat Kor-u-thaisathian",
  "Kritchanat Kulwanich",
  "Thanakorn Praditkanok",
  "Kittiyakarn Kaewmungkun",
];

const avatar_colors = ["bg-blue-600", "bg-sky-600", "bg-indigo-600", "bg-teal-600", "bg-amber-600", "bg-rose-600"];

/** Returns the first letters of the first and last name, e.g. "PB". */
function initials_of(name: string): string {
  const parts = name.split(" ");
  return (parts[0][0] + (parts[parts.length - 1][0] ?? "")).toUpperCase();
}

/** Team page listing the ITCS223 group members. */
function Member() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">ITCS223 · Group 2</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Meet the team</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Travelokè was designed and built by six students at the Faculty of ICT, Mahidol University.
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, index) => (
            <li key={member} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-900/5">
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white ${avatar_colors[index % avatar_colors.length]}`}
                aria-hidden="true"
              >
                {initials_of(member)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-foreground">{member}</p>
                <p className="text-sm text-muted-foreground">Faculty of ICT, Mahidol University</p>
              </div>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}

export default Member;
