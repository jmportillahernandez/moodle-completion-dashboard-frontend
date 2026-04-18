export default function FiltersBar({ filters, setFilters, onApply, mode, setMode }) {
    return (
        <div className="rounded-2xl bg-white p-5 shadow-lg">
            <div className="grid gap-4 md:grid-cols-5">
                <input
                    className="rounded-xl border border-slate-300 px-4 py-2"
                    placeholder="Buscar curso"
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                />

                <select
                    className="rounded-xl border border-slate-300 px-4 py-2"
                    value={filters.courseVisibility}
                    onChange={(e) => setFilters({ ...filters, courseVisibility: e.target.value })}
                >
                    <option value="all">Todos los cursos</option>
                    <option value="active">Cursos activos</option>
                    <option value="hidden">Cursos ocultos</option>
                </select>

                <select
                    className="rounded-xl border border-slate-300 px-4 py-2"
                    value={filters.userStatus}
                    onChange={(e) => setFilters({ ...filters, userStatus: e.target.value })}
                >
                    <option value="all">Todos los usuarios</option>
                    <option value="active">Usuarios activos</option>
                    <option value="deleted">Usuarios eliminados</option>
                </select>

                <select
                    className="rounded-xl border border-slate-300 px-4 py-2"
                    value={filters.completionStatus}
                    onChange={(e) => setFilters({ ...filters, completionStatus: e.target.value })}
                >
                    <option value="all">Todos</option>
                    <option value="completed100">Cursos al 100%</option>
                    <option value="pending">Con pendientes</option>
                </select>

                <select
                    className="rounded-xl border border-slate-300 px-4 py-2"
                    value={mode}
                    onChange={(e) => setMode(e.target.value)}
                >
                    <option value="realtime">Modo realtime</option>
                    <option value="snapshot">Modo snapshot</option>
                </select>
            </div>

            <div className="mt-4 flex gap-3">
                <button
                    onClick={onApply}
                    className="rounded-xl bg-slate-900 px-5 py-2 font-medium text-white"
                >
                    Aplicar filtros
                </button>
            </div>
        </div>
    );
}