import { Link } from "lucide-react";
import { navItems } from "./NavItems";

export default function NavItemsFallback() {
  return (
    <>
      {navItems.map((item) => (
        <Link key={item.href} href={item.href}>
          {item.title}
        </Link>
      ))}
    </>
  );
}