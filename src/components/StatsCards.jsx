const cardBase = 'rounded-2xl p-5 shadow-lg text-white';

export default function StatsCards({ totals }) {
    if (!totals) return null;

    const cards = [
        { label: 'Cursos', value: totals.courses, className: 'bg-slate-900' },
        { label: 'Usuarios inscritos', value: totals.enrolled_users, className: 'bg-blue-700' },
        { label: 'Usuarios completados', value: totals.completed_users, className: 'bg-emerald-600' },
        { label: 'Usuarios pendientes', value: totals.pending_users, className: 'bg-amber-500' },
        { label: 'Tasa de finalización', value: `${totals.completion_rate}%`, className: 'bg-indigo-600' },
        { label: 'Tasa pendiente', value: `${totals.pending_rate}%`, className: 'bg-rose-600' }
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
            {cards.map((card) => (
                <div key={card.label} className={`${cardBase} ${card.className}`}>
                    <div className="text-sm opacity-90">{card.label}</div>
                    <div className="mt-2 text-2xl font-bold">{card.value}</div>
                </div>
            ))}
        </div>
    );
}