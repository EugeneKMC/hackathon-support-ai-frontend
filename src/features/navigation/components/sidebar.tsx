"use client";

import NavItem from "@/features/navigation/components/nav-item";
import UserBlock from "@/features/navigation/components/user-block";
import {
  PRIMARY_NAV_ITEMS,
  SUPPORT_NAV_ITEM,
} from "@/features/navigation/config/nav-items";

const Sidebar = () => {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-64 shrink-0 flex-col border-r border-border bg-card p-3">
      <div className="px-2 py-2">
        <span className="text-lg font-semibold tracking-tight text-foreground">
          Support
        </span>
      </div>

      <nav aria-label="Primary" className="mt-6 flex flex-1 flex-col">
        <ul className="space-y-2">
          {PRIMARY_NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <NavItem item={item} />
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4">
          <NavItem item={SUPPORT_NAV_ITEM} />
        </div>
      </nav>

      <div className="mt-3">
        <UserBlock />
      </div>
    </aside>
  );
};

export default Sidebar;
