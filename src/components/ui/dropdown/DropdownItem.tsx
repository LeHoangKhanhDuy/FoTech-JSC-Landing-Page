import type { MouseEventHandler } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { DropdownIcon } from "@/components/ui/dropdown/DropdownIcon";
import type {
  DropdownBaseItemProps,
  DropdownDangerProps,
} from "@/components/ui/dropdown/types";
import { cn } from "@/lib/utils";

interface DropdownItemProps extends DropdownBaseItemProps, DropdownDangerProps {
  onClick?: MouseEventHandler<HTMLDivElement>;
  active?: boolean;
}

export function DropdownItem({
  icon,
  label,
  description,
  danger,
  disabled,
  shortcut,
  onClick,
  active,
  className,
}: DropdownItemProps) {
  return (
    <DropdownMenu.Item
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "group my-0.5 flex min-h-9 cursor-pointer select-none items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none transition-colors",
        !active && [
          "text-slate-800 hover:bg-slate-100 focus:bg-slate-100 data-[highlighted]:bg-slate-100",
          "dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white dark:focus:bg-slate-800 dark:focus:text-white dark:data-[highlighted]:bg-slate-800 dark:data-[highlighted]:text-white",
        ],
        "data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
        danger &&
          !active &&
          "text-rose-700 dark:text-rose-400 dark:focus:text-rose-300 dark:data-[highlighted]:text-rose-300",
        active && [
          "border border-blue-200 bg-blue-50 font-semibold text-blue-800 focus:bg-blue-100 data-[highlighted]:bg-blue-100",
          "dark:border-blue-500/30 dark:bg-blue-600/20 dark:text-blue-400 dark:focus:bg-blue-600/30 dark:data-[highlighted]:bg-blue-600/30",
        ],
        className
      )}
    >
      <DropdownIcon
        icon={icon}
        className={cn(
          danger
            ? "text-rose-600 dark:text-rose-400"
            : "text-slate-500 group-data-[highlighted]:text-slate-700 dark:text-slate-400 dark:group-data-[highlighted]:text-white",
          active && "text-blue-700 group-data-[highlighted]:text-blue-800 dark:text-blue-400 dark:group-data-[highlighted]:text-blue-300"
        )}
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{label}</span>
        {description ? (
          <span
            className={cn(
              "mt-0.5 block truncate text-xs text-slate-600 dark:text-slate-400",
              active && "text-blue-700 dark:text-blue-300/80"
            )}
          >
            {description}
          </span>
        ) : null}
      </span>
      {shortcut ? (
        <span
          className={cn(
            "ml-auto shrink-0 text-xs font-medium text-slate-600 dark:text-slate-400",
            active && "text-blue-700 dark:text-blue-300/80"
          )}
        >
          {shortcut}
        </span>
      ) : null}
    </DropdownMenu.Item>
  );
}
