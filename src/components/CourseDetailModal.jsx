export default function CourseDetailModal({ open, course, users, onClose }) {
    if (!open || !course) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                    <div>
                        <h3 className="text-xl font-bold">Detalle del curso</h3>
                        <p className="text-sm text-slate-500">{course.course_name}</p>
                    </div>
                    <button onClick={onClose} className="rounded-xl bg-slate-900 px-4 py-2 text-white">
                        Cerrar
                    </button>
                </div>

                <div className="overflow-auto p-6">
                    <table className="min-w-full text-sm">
                        <thead className="bg-slate-100">
                            <tr>
                                <th className="px-4 py-3 text-left">ID</th>
                                <th className="px-4 py-3 text-left">Nombre</th>
                                <th className="px-4 py-3 text-left">Email</th>
                                <th className="px-4 py-3 text-left">Eliminado</th>
                                <th className="px-4 py-3 text-left">Suspendido</th>
                                <th className="px-4 py-3 text-left">Completado</th>
                                <th className="px-4 py-3 text-left">Inicio</th>
                                <th className="px-4 py-3 text-left">Finalización</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.user_id} className="border-t border-slate-200">
                                    <td className="px-4 py-3">{user.user_id}</td>
                                    <td className="px-4 py-3">{user.full_name}</td>
                                    <td className="px-4 py-3">{user.email}</td>
                                    <td className="px-4 py-3">{user.deleted ? 'Sí' : 'No'}</td>
                                    <td className="px-4 py-3">{user.suspended ? 'Sí' : 'No'}</td>
                                    <td className="px-4 py-3">{user.completed ? 'Sí' : 'No'}</td>
                                    <td className="px-4 py-3">{user.timestarted || '-'}</td>
                                    <td className="px-4 py-3">{user.timecompleted || '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}