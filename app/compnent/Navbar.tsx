"use client";

import Link from "next/link";
import { CirclePlus, Home, LayoutDashboard, LogOut, MapPin, Users } from "lucide-react";

/** Modifiez ici les liens de navigation. */
const LINKS = [
  { id: "accueil", label: "Accueil", href: "/", Icon: Home },
  { id: "location", label: "Location", href: "/location", Icon: MapPin },
  { id: "dashboard", label: "Dashboard", href: "/dashboard", Icon: LayoutDashboard },
  { id: "ajouter", label: "Ajouter", href: "/ajouter", Icon: CirclePlus },
  { id: "utilisateurs", label: "Utilisateurs", href: "/utilisateurs", Icon: Users },
] as const;

interface Props {
  active: (typeof LINKS)[number]["id"];
  onLogout: () => void;
}

export default function Navbar({ active, onLogout }: Props) {
  return (
    <nav className="nav" aria-label="Navigation principale">
      {LINKS.map(({ id, label, href, Icon }) => (
        <Link key={id} href={href} className={`nav__item${active === id ? " is-on" : ""}`} aria-current={active === id ? "page" : undefined}>
          <Icon size={15} strokeWidth={1.8} />
          <span>{label}</span>
        </Link>
      ))}
      <span className="nav__sep" aria-hidden />
      <button type="button" className="nav__item nav__item--logout" onClick={onLogout}>
        <LogOut size={15} strokeWidth={1.8} />
        <span>Déconnexion</span>
      </button>
    </nav>
  );
}