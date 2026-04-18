export default function CoursesTable({ rows, onViewDetail }) {
    return (
        <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
            <div className="border-b border-slate-200 px-5 py-4">
                <h2 className="text-xl font-semibold">Cursos</h2>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                    <thead className="bg-slate-100 text-slate-700">
                        <tr>
                            <th className="px-4 py-3 text-left">ID</th>
                            <th className="px-4 py-3 text-left">Curso</th>
                            <th className="px-4 py-3 text-left">Visible</th>
                            <th className="px-4 py-3 text-left">Inscritos</th>
                            <th className="px-4 py-3 text-left">Activos</th>
                            <th className="px-4 py-3 text-left">Eliminados</th>
                            <th className="px-4 py-3 text-left">Completados</th>
                            <th className="px-4 py-3 text-left">Pendientes</th>
                            <th className="px-4 py-3 text-left">% Finalización</th>
                            <th className="px-4 py-3 text-left">% Pendiente</th>
                            <th className="px-4 py-3 text-left">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.course_id} className="border-t border-slate-200 hover:bg-slate-50">
                                <td className="px-4 py-3">{row.course_id}</td>
                                <td className="px-4 py-3">
                                    <div className="font-medium">{row.course_name}</div>
                                    <div className="text-xs text-slate-500">{row.course_shortname}</div>
                                </td>
                                <td className="px-4 py-3">{Number(row.course_visible) === 1 ? 'Sí' : 'No'}</td>
                                <td className="px-4 py-3">{row.enrolled_users}</td>
                                <td className="px-4 py-3">{row.active_users}</td>
                                <td className="px-4 py-3">{row.deleted_users}</td>
                                <td className="px-4 py-3">{row.completed_users}</td>
                                <td className="px-4 py-3">{row.pending_users}</td>
                                <td className="px-4 py-3">
                                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
                                        {row.completion_rate}%
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-700">
                                        {row.pending_rate}%
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <button
                                        onClick={() => onViewDetail(row)}
                                        className="rounded-xl bg-blue-700 px-3 py-2 text-white"
                                    >
                                        Ver detalle
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}