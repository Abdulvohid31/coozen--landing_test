interface StatusScreenProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function StatusScreen({
  title,
  description,
  children,
}: StatusScreenProps) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-semibold text-foreground">{title}</h1>
      <p className="max-w-md text-muted-foreground">{description}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">{children}</div>
    </main>
  );
}
