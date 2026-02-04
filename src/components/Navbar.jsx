import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();

    if (!user) return null;

    return (
        <nav className="navbar">
            <div className="navbar-content">
                <h1 className="logo">📝 Todo App</h1>
                <div className="navbar-right">
                    <span className="user-email">{user.email}</span>
                    <button onClick={logout} className="btn btn-logout">
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
