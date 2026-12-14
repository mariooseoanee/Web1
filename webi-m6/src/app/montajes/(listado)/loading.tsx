export default function MontajesLoading() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Cargando montajes del taller">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="h-20 animate-pulse rounded-[2px] border border-studio-line bg-studio-panel dark:border-stealth-line dark:bg-stealth-panel"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 2 }).map((_, idx) => (
          <div
            key={idx}
            className="h-56 animate-pulse rounded-[2px] border border-studio-line bg-studio-panel dark:border-stealth-line dark:bg-stealth-panel"
          />
        ))}
      </div>
    </div>
  );
}
