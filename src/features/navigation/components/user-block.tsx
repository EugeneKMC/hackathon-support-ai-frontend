"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LuUser, LuLogOut, LuEllipsisVertical } from "react-icons/lu";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/shad-ui/popover";
import Avatar from "@/components/ui/avatar";
import { useAuth } from "@/features/auth/context/auth-provider";
import { getInitials } from "@/features/navigation/helpers/get-initials";
import { ROUTES } from "@/config/routes";

const UserBlock = () => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { user, logout } = useAuth();

  const name = user?.name ?? "—";
  const email = user?.email ?? "—";
  const initials = getInitials(user?.name);

  const handleSignOut = () => {
    setOpen(false);
    logout();
    router.replace(ROUTES.login);
  };

  return (
    <div className="border-t border-border pt-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-muted"
          >
            <Avatar src="" alt={name} fallback={initials} size="default" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {name}
              </p>
              <p className="truncate text-xs text-foreground-300">{email}</p>
            </div>
            <LuEllipsisVertical
              className="size-4 shrink-0 text-foreground-300"
              aria-hidden
            />
          </button>
        </PopoverTrigger>

        <PopoverContent
          side="top"
          align="start"
          sideOffset={8}
          className="w-(--radix-popover-trigger-width) p-0"
        >
          <div className="flex items-center gap-3 p-3">
            <Avatar src="" alt={name} fallback={initials} size="default" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {name}
              </p>
              <p className="truncate text-xs text-foreground-300">{email}</p>
            </div>
          </div>

          <div className="border-t border-border p-1">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
            >
              <LuUser className="size-4 shrink-0" aria-hidden />
              Profile
            </button>
          </div>

          <div className="border-t border-border p-1">
            <button
              type="button"
              onClick={handleSignOut}
              className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
            >
              <LuLogOut className="size-4 shrink-0" aria-hidden />
              Sign out
            </button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default UserBlock;
