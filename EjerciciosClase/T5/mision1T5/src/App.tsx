import BotonTema from "./components/BotonTema";
import HeroLumen from "./components/HeroLumen";
import SeccionFeatures from "./components/SectionFeatures";
import SeccionPrecios from "./components/SectionPrecios";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-50">
      <BotonTema />
      <HeroLumen />
      <main>
        <SeccionFeatures />
        <SeccionPrecios />
      </main>
      <footer className="border-t border-slate-200 px-6 py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        Lumen · App de hábitos de estudio
      </footer>
    </div>
  );
}