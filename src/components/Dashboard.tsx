import PermissionGate from "./PermissionGate";
import StudentDashboard from "./StudentDashboard";

const Dashboard = () => {
  return (
    <>
      <div>
        <PermissionGate permissions={["VIEW_STUDENT_DASHBOARD"]}>
          <StudentDashboard />
        </PermissionGate>

        {/* Tutor Section */}
        <PermissionGate permissions={["VIEW_TUTOR_DASHBOARD"]}>
          <section className="dashboard-section tutor-section">
            <h2>📚 Tutor Dashboard</h2>
            <div className="card-grid">
              <div className="card">
                <h3>My Classes</h3>
                <p className="card-value">3</p>
                <p className="card-label">Active Classes</p>
              </div>
              <div className="card">
                <h3>Students</h3>
                <p className="card-value">45</p>
                <p className="card-label">Total Students</p>
              </div>
              <div className="card">
                <h3>To Grade</h3>
                <p className="card-value">12</p>
                <p className="card-label">Assignments</p>
              </div>
            </div>
          </section>
        </PermissionGate>
      </div>
    </>
  );
};

export default Dashboard;
