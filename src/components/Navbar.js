import Link from "next/link";
import NavLink from "@/components/NavLink";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <Link href="/" className="navbar-brand">LibraNext</Link>
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <NavLink href="/livres">Catalogue</NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}