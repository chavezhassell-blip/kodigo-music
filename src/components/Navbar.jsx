import { NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="navbar">
            <h1 className="logo">🎵 Kodigo Music</h1>
            <div className="links">
                <NavLink to="/">Inicio</NavLink>
                <NavLink to="/biblioteca">Biblioteca</NavLink>
            </div>
        </nav>
    );
}