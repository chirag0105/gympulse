import { Card } from '../components/ui';
import './DashboardPlaceholder.css';

function ClientDashboard() {
    return (
        <div className="dashboard">
            <div className="dashboard-welcome">
                <h2>Welcome Back! 🏃</h2>
                <p>Ready for your next workout?</p>
            </div>
            <div className="dashboard-grid">
                <Card variant="glass">
                    <Card.Body>
                        <div className="stat-card">
                            <span className="stat-icon">📅</span>
                            <div className="stat-info">
                                <span className="stat-value">0</span>
                                <span className="stat-label">Workouts Today</span>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
                <Card variant="glass">
                    <Card.Body>
                        <div className="stat-card">
                            <span className="stat-icon">🔥</span>
                            <div className="stat-info">
                                <span className="stat-value">0</span>
                                <span className="stat-label">Day Streak</span>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
                <Card variant="glass">
                    <Card.Body>
                        <div className="stat-card">
                            <span className="stat-icon">⚡</span>
                            <div className="stat-info">
                                <span className="stat-value">0 kg</span>
                                <span className="stat-label">Total Lifted</span>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
                <Card variant="glass">
                    <Card.Body>
                        <div className="stat-card">
                            <span className="stat-icon">✅</span>
                            <div className="stat-info">
                                <span className="stat-value">0</span>
                                <span className="stat-label">Completed</span>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
            </div>
            <Card>
                <Card.Header><h3>Today's Schedule</h3></Card.Header>
                <Card.Body>
                    <p style={{ color: 'var(--color-text-secondary)' }}>
                        No workouts scheduled for today. Check back later!
                    </p>
                </Card.Body>
            </Card>
        </div>
    );
}

export default ClientDashboard;
