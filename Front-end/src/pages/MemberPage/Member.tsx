import { Instagram } from "lucide-react";
import Header from "../Header";
import Footer from "../Footer";

const members = [
  { name: "Pakkapol Boonluck", student_id: "6688010", instagram: "keng_pkp" },
  { name: "Warut Whamkaveephart", student_id: "6688046", instagram: "zun.kkp" },
  { name: "Chaiwat Kor-u-thaisathian", student_id: "6688050", instagram: "monsofun" },
  { name: "Kritchanat Kulwanich", student_id: "6688053", instagram: "champ_kritchanat" },
  { name: "Thanakorn Praditkanok", student_id: "6688087", instagram: "guidegtp_" },
  { name: "Kittiyakarn Kaewmungkun", student_id: "6688191", instagram: "kkittiyakarn" },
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
            <li key={member.student_id} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-900/5">
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white ${avatar_colors[index % avatar_colors.length]}`}
                aria-hidden="true"
              >
                {initials_of(member.name)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-foreground">{member.name}</p>
                <p className="text-sm text-muted-foreground">Student ID {member.student_id}</p>
              </div>
              <a
                href={`https://www.instagram.com/${member.instagram}/`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on Instagram`}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-primary"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}

export default Member;
