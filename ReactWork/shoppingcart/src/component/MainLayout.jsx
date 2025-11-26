import React from 'react'
import { Link } from 'react-router-dom'
import './MainLayout.css'

function MainLayout() {
    return (
        <div>
            <nav className="main-nav">
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/register" className="nav-link">Register</Link>
            </nav>
        </div>
    )
}

export default MainLayout