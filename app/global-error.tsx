"use client";

import "./globals.css";

// Replaces the root layout when it fails, so no i18n provider is available:
// the copy is in the default locale (ru) on purpose.
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="ru">
      <body className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background px-4 text-center text-foreground">
        <h1 className="text-3xl font-semibold">Что-то пошло не так</h1>
        <p className="max-w-md text-muted-foreground">
          Попробуйте обновить страницу.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-4 h-11 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          Повторить
        </button>
      </body>
    </html>
  );
}
