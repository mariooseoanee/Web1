import { useState } from "react";
import Boton from "./Boton";
import Badge from "./Badge";
import Card from "./Card";
import Input from "./Input";

export default function Showcase() {
    const [oscuro, setOscuro] = useState(false);
    const [simularCarga, setSimularCarga] = useState(false);
    const [email, setEmail] = useState("");

    const alternarTema = () => {
        const siguiente = !oscuro;
        setOscuro(siguiente);
        document.documentElement.classList.toggle("dark", siguiente);
    };

    const dispararCarga = () => {
        setSimularCarga(true);
        setTimeout(() => setSimularCarga(false), 1800);
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
                    <div>
                        <div className="flex items-center gap-2.5">
                            <h1 className="font-display text-2xl font-bold tracking-tight text-aurora-700 dark:text-aurora-300">
                                Aurora UI
                            </h1>
                            <Badge color="aurora">v1.0 · @theme</Badge>
                        </div>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                            Sistema de diseño modular con tokens OKLCH, variantes y tailwind-merge.
                        </p>
                    </div>

                    <Boton variante="contorno" tamano="sm" onClick={alternarTema}>
                        {oscuro ? "☀️ Tema claro" : "🌙 Tema oscuro"}
                    </Boton>
                </div>
            </header>

            <main className="mx-auto grid max-w-5xl gap-8 px-6 py-10">
                {/* Sección 1: Tokens de color Aurora */}
                <Card>
                    <h2 className="font-display text-lg font-semibold">
                        1. Tokens de color (<code className="text-sm">--color-aurora-*</code>)
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        Rampa perceptualmente uniforme definida en <code>@theme</code> con <code>oklch()</code>.
                    </p>
                    <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-8">
                        <div className="rounded-lg bg-aurora-50 p-3 text-center text-xs font-medium text-slate-900 ring-1 ring-slate-200">
                            50
                        </div>
                        <div className="rounded-lg bg-aurora-100 p-3 text-center text-xs font-medium text-slate-900">
                            100
                        </div>
                        <div className="rounded-lg bg-aurora-200 p-3 text-center text-xs font-medium text-slate-900">
                            200
                        </div>
                        <div className="rounded-lg bg-aurora-300 p-3 text-center text-xs font-medium text-slate-950">
                            300
                        </div>
                        <div className="rounded-lg bg-aurora-400 p-3 text-center text-xs font-medium text-white">
                            400
                        </div>
                        <div className="rounded-lg bg-aurora-500 p-3 text-center text-xs font-medium text-white">
                            500
                        </div>
                        <div className="rounded-lg bg-aurora-600 p-3 text-center text-xs font-medium text-white">
                            600
                        </div>
                        <div className="rounded-lg bg-aurora-700 p-3 text-center text-xs font-medium text-white">
                            700
                        </div>
                    </div>
                </Card>

                {/* Sección 2: Botones */}
                <Card>
                    <h2 className="font-display text-lg font-semibold">
                        2. &lt;Boton /&gt; · Variantes, tamaños y estados
                    </h2>

                    <div className="mt-5 space-y-6">
                        <div>
                            <p className="mb-2.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                                Variantes (incluye reto peligro)
                            </p>
                            <div className="flex flex-wrap items-center gap-3">
                                <Boton variante="solido">Sólido</Boton>
                                <Boton variante="contorno">Contorno</Boton>
                                <Boton variante="fantasma">Fantasma</Boton>
                                <Boton variante="peligro">Peligro</Boton>
                            </div>
                        </div>

                        <div>
                            <p className="mb-2.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                                Tamaños
                            </p>
                            <div className="flex flex-wrap items-center gap-3">
                                <Boton tamano="sm">Pequeño (sm)</Boton>
                                <Boton tamano="md">Mediano (md)</Boton>
                                <Boton tamano="lg">Grande (lg)</Boton>
                            </div>
                        </div>

                        <div>
                            <p className="mb-2.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                                Estados y sobrescritura con cn()
                            </p>
                            <div className="flex flex-wrap items-center gap-3">
                                <Boton disabled>Deshabilitado</Boton>
                                <Boton cargando={simularCarga} onClick={dispararCarga}>
                                    {simularCarga ? "Guardando..." : "Probar estado cargando"}
                                </Boton>
                                <Boton className="px-8">Con className="px-8"</Boton>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Sección 3: Badges */}
                <Card>
                    <h2 className="font-display text-lg font-semibold">
                        3. &lt;Badge /&gt; · Indicadores semánticos
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-3">
                        <Badge color="aurora">Aurora</Badge>
                        <Badge color="neutro">Neutro</Badge>
                        <Badge color="exito">Publicado</Badge>
                        <Badge color="aviso">En revisión</Badge>
                        <Badge color="peligro">Error crítico</Badge>
                    </div>
                </Card>

                {/* Sección 4: Inputs */}
                <Card>
                    <h2 className="font-display text-lg font-semibold">
                        4. &lt;Input /&gt; · Accesibilidad y validación
                    </h2>
                    <div className="mt-4 grid gap-5 sm:grid-cols-3">
                        <Input
                            etiqueta="Nombre del proyecto"
                            placeholder="Ej. Aurora Design System"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <Input
                            etiqueta="Correo electrónico"
                            type="email"
                            defaultValue="usuario-sin-arroba"
                            error="Introduce un formato de correo válido."
                        />
                        <Input
                            etiqueta="Token de API (solo lectura)"
                            defaultValue="aur_live_98a76f54"
                            disabled
                        />
                    </div>
                </Card>

                {/* Sección 5: Cards y prueba de rounded-none */}
                <div className="grid gap-6 sm:grid-cols-2">
                    <Card>
                        <Badge color="aurora">Default</Badge>
                        <h3 className="font-display mt-3 text-base font-semibold">
                            Card con token rounded-card
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                            Aplica el radio personalizado <code>--radius-card</code> (1rem) y sombra sutil.
                        </p>
                    </Card>

                    <Card className="rounded-none border-aurora-300 dark:border-aurora-700">
                        <Badge color="neutro">className="rounded-none"</Badge>
                        <h3 className="font-display mt-3 text-base font-semibold">
                            Card con conflicto resuelto por cn()
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                            Gracias a <code>extendTailwindMerge</code>, <code>rounded-none</code> sustituye a{" "}
                            <code>rounded-card</code> sin colisiones.
                        </p>
                    </Card>
                </div>
            </main>
        </div>
    );
}