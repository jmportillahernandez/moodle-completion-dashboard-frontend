export default function Header() {
    return (
        <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-blue-900 to-slate-800 p-8 text-white shadow-xl">
            <h1 className="text-3xl font-bold">Moodle Course Completion Dashboard</h1>
            <p className="mt-2 text-slate-200">
                Reporte ejecutivo de finalización de cursos usando tablas nativas de Moodle + Node.js + React.
            </p>
        </div>
    );
}