import { useAuth } from '../../context/AuthContext';
import { Avatar } from '../ui';
import './Topbar.css';

function Topbar({ title, onMenuToggle }) {
    const { user } = useAuth();

    return (
        <header className="topbar">
            <div className="topbar-left">
                <button className="topbar-menu" onClick={onMenuToggle} aria-label="Toggle menu">
                    ☰
                </button>
                <h1 className="topbar-title">{title}</h1>
            </div>
            <div className="topbar-right">
                <button className="topbar-notif" title="Notifications (coming soon)">
                    🔔
                    {/* <span className="topbar-notif-badge">3</span> */}
                </button>
                <div className="topbar-user">
                    <Avatar name={`${user?.firstName} ${user?.lastName}`} size="sm" />
                    <span className="topbar-user-name">{user?.firstName}</span>
                </div>
            </div>
        </header>
    );
}

export default Topbar;
