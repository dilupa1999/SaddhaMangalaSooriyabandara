"use client";

import { type DecadeGroup, type WorkRole } from "@/data/works";

export type RoleFilter = "All" | Extract<WorkRole, "Scriptwriter" | "Producer" | "Actor">;
export type DecadeFilter = "All" | DecadeGroup;

interface FilterBarProps {
  roleFilter: RoleFilter;
  decadeFilter: DecadeFilter;
  onRoleChange: (role: RoleFilter) => void;
  onDecadeChange: (decade: DecadeFilter) => void;
  totalCount: number;
}

const ROLE_OPTIONS: RoleFilter[] = ["All", "Scriptwriter", "Producer", "Actor"];
const DECADE_OPTIONS: DecadeFilter[] = ["All", "2000s", "2010s", "2020s+"];

/**
 * Interactive dual filter bar for filtering teledrama works by Role and Decade.
 */
export function FilterBar({
  roleFilter,
  decadeFilter,
  onRoleChange,
  onDecadeChange,
  totalCount,
}: FilterBarProps) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-5 rounded-xl border border-white/[0.06] bg-[#08111D]/70 p-4 sm:p-5 lg:flex-row lg:items-center">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-2 font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.3em] text-[#4A6580] uppercase">
          ROLE
        </span>
        {ROLE_OPTIONS.map((role) => {
          const active = roleFilter === role;
          return (
            <button
              key={role}
              type="button"
              onClick={() => onRoleChange(role)}
              aria-pressed={active}
              className={`rounded-lg border px-3 py-1.5 font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.22em] uppercase transition focus-visible:outline-2 focus-visible:outline-[#2E9BFF] ${
                active
                  ? "border-[#2E9BFF] bg-[#2E9BFF]/18 text-white shadow-[0_0_18px_rgba(46,155,255,0.22)]"
                  : "border-white/[0.06] bg-[#050B14]/60 text-[#8FA3B8] hover:border-white/20 hover:text-white"
              }`}
            >
              {role}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.3em] text-[#4A6580] uppercase">
            ERA
          </span>
          {DECADE_OPTIONS.map((dec) => {
            const active = decadeFilter === dec;
            return (
              <button
                key={dec}
                type="button"
                onClick={() => onDecadeChange(dec)}
                aria-pressed={active}
                className={`rounded-lg border px-3 py-1.5 font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.2em] uppercase transition focus-visible:outline-2 focus-visible:outline-[#2E9BFF] ${
                  active
                    ? "border-[#2E9BFF] bg-[#2E9BFF]/18 text-white"
                    : "border-white/[0.06] bg-[#050B14]/60 text-[#8FA3B8] hover:border-white/20 hover:text-white"
                }`}
              >
                {dec}
              </button>
            );
          })}
        </div>

        <span className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.24em] text-[#5CB3FF] uppercase">
          {totalCount} CREDITS
        </span>
      </div>
    </div>
  );
}
