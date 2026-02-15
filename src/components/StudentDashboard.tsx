const StudentDashboard = () => {
    return (
        <>
            <section className="dashboard-section student-section">
                <h2>🎓 Student Dashboard</h2>
                <div className="card-grid">
                    <div className="card">
                        <h3>My Courses</h3>
                        <p className="card-value">5</p>
                        <p className="card-label">Active Courses</p>
                        <button>Upload Assignments</button>
                    </div>
                    <div className="card">
                        <h3>Assignments</h3>
                        <p className="card-value">3</p>
                        <p className="card-label">Pending</p>
                    </div>
                    <div className="card">
                        <h3>Grades</h3>
                        <p className="card-value">A-</p>
                        <p className="card-label">Average</p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default StudentDashboard;
