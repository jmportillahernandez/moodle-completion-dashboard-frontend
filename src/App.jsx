import { useEffect, useState } from 'react';
  };

const loadSnapshot = async () => {
    setLoading(true);
    try {
        const response = await getLatestSnapshot();
        setData({ totals: response.totals, rows: response.rows || [] });
        setLatestSnapshot(response.latestSnapshot);
    } finally {
        setLoading(false);
    }
};

const handleApply = async () => {
    if (mode === 'realtime') {
        await loadRealtime();
    } else {
        await loadSnapshot();
    }
};

const handleViewDetail = async (course) => {
    setSelectedCourse(course);
    const users = await getCourseDetail(course.course_id);
    setCourseUsers(users);
    setDetailOpen(true);
};

const handleInitSnapshot = async () => {
    await initSnapshot();
    await loadSnapshot();
};

const handleRefreshSnapshot = async () => {
    await refreshSnapshot();
    await loadSnapshot();
};

useEffect(() => {
    loadRealtime();
}, []);

return (
    <div className="min-h-screen p-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-6">
            <Header />

            <SnapshotPanel
                onInit={handleInitSnapshot}
                onRefresh={handleRefreshSnapshot}
                latestSnapshot={latestSnapshot}
            />

            <FiltersBar
                filters={filters}
                setFilters={setFilters}
                onApply={handleApply}
                mode={mode}
                setMode={setMode}
            />

            <StatsCards totals={data.totals} />

            <div className="rounded-2xl bg-white p-4 shadow-lg">
                {loading ? (
                    <div className="py-10 text-center text-slate-500">Cargando reporte...</div>
                ) : (
                    <CoursesTable rows={data.rows || []} onViewDetail={handleViewDetail} />
                )}
            </div>
        </div>

        <CourseDetailModal
            open={detailOpen}
            course={selectedCourse}
            users={courseUsers}
            onClose={() => setDetailOpen(false)}
        />
    </div>
);
}