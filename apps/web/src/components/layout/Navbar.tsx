import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { useTheme } from "@/components/theme-provider";
import { asset, useMedia, useScrollSpy } from "@/components/sumi/hooks";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "tools", label: "Tools" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];
const SECTION_IDS = NAV_ITEMS.map((i) => i.id).filter((id) => id !== "home");

/** Anchor on the home page; a router link back to "/#section" from the gallery pages. */
function NavAnchor({
  id,
  isHome,
  className,
  onClick,
  current,
  children,
}: {
  id: string;
  isHome: boolean;
  className?: string;
  onClick?: () => void;
  current?: boolean;
  children: ReactNode;
}) {
  const href = `#${id}`;
  const ariaCurrent = current ? "true" : undefined;
  if (isHome) {
    return (
      <a href={href} className={className} onClick={onClick} aria-current={ariaCurrent}>
        {children}
      </a>
    );
  }
  return (
    <Link to={{ pathname: "/", hash: href }} className={className} onClick={onClick} aria-current={ariaCurrent}>
      {children}
    </Link>
  );
}

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const systemDark = useMedia("(prefers-color-scheme: dark)");
  const isDarkMode = theme === "dark" || (theme === "system" && systemDark);
  const toggleTheme = () => setTheme(isDarkMode ? "light" : "dark");

  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  // A light spring lets the pill glide between items without a heavy bounce.
  const pillTransition = reduceMotion ? { duration: 0 } : { type: "spring" as const, bounce: 0.12, duration: 0.5 };

  // Active item: the gallery pages belong to "Projects"; on the home page it follows the scroll.
  // A click claims the indicator immediately so it slides once instead of hopping through
  // every section it scrolls past.
  const spy = useScrollSpy(isHome ? SECTION_IDS : []);
  const [pending, setPending] = useState<string | null>(null);
  const activeId = !isHome ? "projects" : (pending ?? spy);

  useEffect(() => {
    if (!pending) return;
    // hand control back to the scroll once the jump has landed, or as soon as the visitor scrolls
    const release = () => setPending(null);
    const timer = window.setTimeout(release, 1100);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    window.addEventListener("keydown", release);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
      window.removeEventListener("keydown", release);
    };
  }, [pending]);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onDown = (e: PointerEvent) => !(e.target as Element).closest(".sumi-nav") && setMenuOpen(false);
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  return (
    <header className="sumi-nav sticky top-3 z-50 mx-auto flex w-fit max-w-[calc(100%_-_1.5rem)] items-center justify-between gap-2 px-2 py-1.5 sm:top-4 sm:gap-2.5 sm:px-2.5">
      <NavAnchor id="home" isHome={isHome} onClick={() => setPending("home")} className="group flex shrink-0 items-center gap-2">
        <div
          className="size-8 shrink-0 rounded-full border p-[2px] transition-transform duration-300 group-hover:scale-[1.04] sm:size-9"
          style={{ borderColor: "var(--gold)" }}
        >
          <img src={asset("images/profile-brown.jpg")} alt="JM Caris" className="h-full w-full rounded-full object-cover" />
        </div>
        <div className="md:hidden lg:block">
          <p className="sumi-brand text-[0.78rem] text-[#e05232] sm:text-[0.82rem]">
            jmcaris
          </p>
        </div>
      </NavAnchor>

      <nav className="mr-2 hidden items-center md:ml-4 md:flex lg:ml-5 lg:mr-3" aria-label="Primary">
        {NAV_ITEMS.map(({ id, label }) => {
          const active = activeId === id;
          return (
            <NavAnchor
              key={id}
              id={id}
              isHome={isHome}
              current={active}
              onClick={() => setPending(id)}
              className="sumi-nav-link"
            >
              {active && (
                <motion.span
                  layoutId="nav-indicator"
                  className="sumi-nav-indicator"
                  transition={pillTransition}
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{label}</span>
            </NavAnchor>
          );
        })}
      </nav>

      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to ink night mode"}
          aria-pressed={isDarkMode}
          title={isDarkMode ? "Switch to light mode" : "Switch to ink night mode"}
          className="sumi-tile inline-flex size-8 shrink-0 items-center justify-center !rounded-full transition-colors duration-300 hover:border-[color:var(--gold)] hover:bg-[rgba(201,169,106,0.16)] sm:size-9"
          style={{ color: "var(--ink)", background: "transparent" }}
        >
          {isDarkMode ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-[18px]" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-[18px]" aria-hidden="true">
              <path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="sumi-tile inline-flex size-8 shrink-0 items-center justify-center !rounded-full transition hover:bg-[rgba(201,169,106,0.16)] md:hidden sm:size-9"
          style={{ color: "var(--ink)" }}
        >
          {menuOpen ? <X className="size-[18px]" aria-hidden="true" /> : <Menu className="size-[18px]" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile menu: a second floating sheet under the pill, so the pill silhouette never changes */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="sumi-nav-sheet absolute inset-x-0 top-full mt-2 md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="grid gap-0.5">
              {NAV_ITEMS.map(({ id, label }) => {
                const active = activeId === id;
                return (
                  <li key={id}>
                    <NavAnchor
                      id={id}
                      isHome={isHome}
                      current={active}
                      onClick={() => {
                        setPending(id);
                        setMenuOpen(false);
                      }}
                      className="sumi-nav-link sumi-nav-link-block"
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-indicator-mobile"
                          className="sumi-nav-indicator"
                          transition={pillTransition}
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </NavAnchor>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
