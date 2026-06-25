import {
  RiDashboardFill,
  RiFileTextFill,
  RiArmchairFill,
  RiToolsFill,
  RiLifebuoyFill,
} from "react-icons/ri";
import type { IconType } from "react-icons";
import { ROUTES } from "@/config/routes";

export type NavItem = {
  label: string;
  href: string;
  icon: IconType;
};

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: ROUTES.dashboard, icon: RiDashboardFill },
  { label: "Invoice", href: ROUTES.invoice, icon: RiFileTextFill },
  { label: "Seats", href: ROUTES.seats, icon: RiArmchairFill },
  { label: "Service Request", href: ROUTES.serviceRequest, icon: RiToolsFill },
];

export const SUPPORT_NAV_ITEM: NavItem = {
  label: "Support",
  href: ROUTES.support,
  icon: RiLifebuoyFill,
};
