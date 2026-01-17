import { Link, useLocation, useNavigate } from 'react-router-dom'
import './Navigation.css'

export default function Navigation() {
    const navigate = useNavigate()
    const location = useLocation()
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null')

    const handleLogout = () => {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('currentUser')
            navigate('/login')
        }
    }

    if (!user) {
        return null
    }

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-logo">
                    <h1>🛍️ GoBazaar</h1>
                </div>
                
                <div className="nav-search">
                    <input 
                        type="text" 
                        className="search-input" 
                        placeholder="🔍 Search products..." 
                    />
                </div>
                
                <ul className="nav-menu">
                    <li>
                        <Link 
                            to="/" 
                            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <a href="#products" className="nav-link">Products</a>
                    </li>
                    <li>
                        <a href="#about" className="nav-link">About</a>
                    </li>
                    <li>
                        <a href="#contact" className="nav-link">Contact</a>
                    </li>
                </ul>
                <div className="nav-right">
                    <Link to="/profile" className="profile-btn">Profile</Link>
                    <button className="logout-btn" onClick={handleLogout}>Logout</button>
                </div>
            </div>
        </nav>
    )
}
