import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    return (
        <header className="site-header">
            <div className="header-inner">
                <a className="brand-logo" onClick={closeMenu}>
                    <span className="brand-mark" aria-hidden="true">◆</span>
                    <span>PriyaApp</span>
                </a>

                <button
                    type="button"
                    className="menu-toggle"
                    aria-expanded={menuOpen}
                    aria-controls="primary-nav"
                    aria-label="Toggle navigation menu"
                    onClick={() => setMenuOpen((prev) => !prev)}
                >
                    <span className="menu-bar" />
                    <span className="menu-bar" />
                    <span className="menu-bar" />
                </button>

                <nav
                    id="primary-nav"
                    className={`site-nav ${menuOpen ? 'is-open' : ''}`}
                    aria-label="Primary"
                >
                    <ul className="nav-list">
                        <li>
                            <NavLink to='/' className="nav-link" onClick={closeMenu}>
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to='add' className="nav-link" onClick={closeMenu}>
                                Add Todo
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to='About' className="nav-link" onClick={closeMenu}>
                                About
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to='Contact' className="nav-link" onClick={closeMenu}>
                                Contact
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to='ref' className="nav-link" onClick={closeMenu}>
                                Use Ref
                            </NavLink>
                        </li>  <li>
                            <NavLink to='effect' className="nav-link" onClick={closeMenu}>
                                Use Effect
                            </NavLink>
                        </li>
                    </ul>

                    <a className="nav-cta" onClick={closeMenu}>
                        Get Started
                    </a>
                </nav>
            </div>
        </header>
    )
}

export default Header
