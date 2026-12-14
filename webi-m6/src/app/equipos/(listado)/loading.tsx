export default function EquiposLoading() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Cargando equipos">
      <div className="h-10 w-72 animate-pulse rounded-[2px] bg-studio-surface dark:bg-stealth-surface" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="h-96 animate-pulse rounded-[2px] border border-studio-line bg-studio-panel p-5 dark:border-stealth-line dark:bg-stealth-panel"
          />
        ))}
      </div>
    </div>
  );
}
