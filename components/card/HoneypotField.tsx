"use client";

import { useFormContext } from "react-hook-form";

import { HONEYPOT_FIELD } from "@/lib/schemas/guard.schema";

// Anti-spam trap: invisible and unreachable for people, filled in by bots. The
// server treats any value here as spam (lib/server/anti-spam.ts).
export default function HoneypotField() {
  const { register } = useFormContext();

  return (
    <div aria-hidden="true" className="sr-only">
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        {...register(HONEYPOT_FIELD)}
      />
    </div>
  );
}
