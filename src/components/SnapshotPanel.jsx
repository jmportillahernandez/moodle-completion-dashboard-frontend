export default function SnapshotPanel({ onInit, onRefresh, latestSnapshot }) {
    return (
        <div className="rounded-2xl bg-white p-5 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold">Modo snapshot / ETL</h2>
                    <p className="text-sm text-slate-500">
                        Recomendado para producción cuando no conviene consultar Moodle en tiempo real.
                    </p>
                    <p className="mt-2 text-sm text-slate-600">
                        Último snapshot: {latestSnapshot ? String(latestSnapshot) : 'No disponible'}
                    </p>
                </div>

                <div className="flex gap-3">
                    <button onClick={onInit} className="rounded-xl bg-slate-900 px-4 py-2 text-white">
                        Inicializar snapshot
                    </button>
                    <button onClick={onRefresh} className="rounded-xl bg-emerald-600 px-4 py-2 text-white">
                        Refrescar snapshot
                    </button>
                </div>
            </div>
        </div>
    );
}