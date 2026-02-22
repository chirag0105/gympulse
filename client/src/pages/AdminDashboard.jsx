import { Card } from '../components/ui';
import './DashboardPlaceholder.css';

function AdminDashboard() {
    return (
        <div className="dashboard">
            <div className="dashboard-welcome">
                <h2>Admin Panel 🛡️</h2>
                <p>System overview and management</p>
            </div>
            <div className="dashboard-grid">
                <Card variant="glass">
                    <Card.Body>
                        <div className="stat-card">
                            <span className="stat-icon">🏋️</span>
                            <div className="stat-info">
                                <span className="stat-value">0</span>
                                <span className="stat-label">Personal Trainers</span>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
                <Card variant="glass">
                    <Card.Body>
                        <div className="stat-card">
                            <span className="stat-icon">👥</span>
                            <div className="stat-info">
                                <span className="stat-value">0</span>
                                <span className="stat-label">Clients</span>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
                <Card variant="glass">
                    <Card.Body>
                        <div className="stat-card">
                            <span className="stat-icon">💪</span>
                            <div className="stat-info">
                                <span className="stat-value">0</span>
                                <span className="stat-label">Exercises</span>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
                <Card variant="glass">
                    <Card.Body>
                        <div className="stat-card">
                            <span className="stat-icon">📊</span>
                            <div className="stat-info">
                                <span className="stat-value">0</span>
                                <span className="stat-label">Total Workouts</span>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
            </div>
        </div>
    );
}

export default AdminDashboard;
