export function Footer() {
  return (
    <footer className="border-t border-studio-line bg-studio-surface py-6 dark:border-stealth-line dark:bg-stealth-surface">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 font-mono text-xs text-studio-muted sm:flex-row sm:items-center sm:px-6 lg:px-8 dark:text-stealth-muted">
        <span className="font-sans text-sm font-bold tracking-tight text-studio-ink dark:text-stealth-ink">
          CHASSIS
        </span>
        <span>Configurador de PC a medida</span>
      </div>
    </footer>
  );
}
