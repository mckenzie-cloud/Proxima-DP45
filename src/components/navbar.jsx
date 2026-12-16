import { Link } from "@tanstack/react-router";
import { LogoMark } from "@/components/logo-mark";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-[54px] max-w-[1200px] items-center justify-between px-5">
        <Link
          to="/"
          aria-label="Proxima home"
          className="flex items-center gap-3 text-[17px] font-medium tracking-tight"
        >
          <LogoMark className="h-[22px] w-auto text-foreground" />
          <span>Proxima</span>
        </Link>

        <nav aria-label="Main">
          <Link
            to="/solve"
            className="rounded-[10px] px-3.5 py-[7px] text-[15px] transition-colors"
            inactiveProps={{
              className: "text-muted-foreground hover:text-foreground",
            }}
            activeProps={{ className: "bg-muted text-foreground/80" }}
          >
            Solver
          </Link>
        </nav>
      </div>
    </header>
  );
}
