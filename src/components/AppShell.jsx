import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Discover", to: "/discover" },
  { label: "Sessions", to: "/sessions" },
  { label: "Dashboard", to: "/dashboard" },
];

export default function AppShell() {
  return (
    <div className="min-h-screen bg-ink-950 text-slate-100">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[8%] top-20 h-72 w-72 animate-drift rounded-full bg-teal-400/18 blur-3xl" />
        <div className="absolute right-[10%] top-1/3 h-80 w-80 animate-drift rounded-full bg-coral-400/18 blur-3xl [animation-delay:1.5s]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 animate-drift rounded-full bg-gold-400/[0.12] blur-3xl [animation-delay:3s]" />
        <div className="absolute inset-0 bg-grid bg-[size:70px_70px] animate-pulse-grid" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.14),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(251,113,133,0.12),transparent_28%),linear-gradient(180deg,#050816_0%,#0b1020_48%,#050816_100%)]" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-ink-950/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <NavLink to="/" className="font-display text-2xl font-semibold tracking-tight text-white">
            Knit
          </NavLink>
          <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm transition ${
                    isActive ? "bg-white text-ink-950" : "text-slate-300 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button className="rounded-full border border-teal-300/40 bg-teal-400/10 px-4 py-2 text-sm font-medium text-teal-200 shadow-glow transition hover:bg-teal-400/20">
            Start Swapping
          </button>
        </div>
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 pb-4 md:hidden lg:px-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full border px-4 py-2 text-sm transition ${
                  isActive
                    ? "border-white bg-white text-ink-950"
                    : "border-white/10 bg-white/5 text-slate-300"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
