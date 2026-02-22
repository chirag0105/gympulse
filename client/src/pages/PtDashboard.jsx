import { Card } from '../components/ui';
import './DashboardPlaceholder.css';

function PtDashboard() {
    return (
        <div className="dashboard">
            <div className="dashboard-welcome">
                <h2>Welcome, Trainer! 🏋️</h2>
                <p>Here's your training overview</p>
            </div>
            <div className="dashboard-grid">
                <Card variant="glass">
                    <Card.Body>
                        <div className="stat-card">
                            <span className="stat-icon">👥</span>
                            <div className="stat-info">
                                <span className="stat-value">0</span>
                                <span className="stat-label">Active Clients</span>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
                <Card variant="glass">
                    <Card.Body>
                        <div className="stat-card">
                            <span className="stat-icon">🏋️</span>
                            <div className="stat-info">
                                <span className="stat-value">0</span>
                                <span className="stat-label">Workout Plans</span>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
                <Card variant="glass">
                    <Card.Body>
                        <div className="stat-card">
                            <span className="stat-icon">📅</span>
                            <div className="stat-info">
                                <span className="stat-value">0</span>
                                <span className="stat-label">Scheduled Today</span>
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
                                <span className="stat-label">Completed This Week</span>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
            </div>
            <Card>
                <Card.Header><h3>Quick Actions</h3></Card.Header>
                <Card.Body>
                    <p style={{ color: 'var(--color-text-secondary)' }}>
                        Phase 2 will add client management, workout creation, and calendar features here.
                    </p>
                </Card.Body>
            </Card>
        </div>
    );
}

export default PtDashboard;
