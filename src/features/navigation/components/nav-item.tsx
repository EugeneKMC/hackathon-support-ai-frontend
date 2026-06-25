"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/config/routes";
import type { NavItem as NavItemType } from "@/features/navigation/config/nav-items";

type Props = {
  item: NavItemType;
};

const NavItem = ({ item }: Props) => {
  const pathname = usePathname();
  const Icon = item.icon;

  const isActive =
    item.href === ROUTES.home
      ? pathname === ROUTES.home
      : pathname.startsWith(item.href);

  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-gray-500 hover:bg-muted hover:text-gray-700",
      )}
    >
      <Icon className="size-5 shrink-0" aria-hidden />
      <span className="truncate">{item.label}</span>
    </Link>
  );
};

export default NavItem;
